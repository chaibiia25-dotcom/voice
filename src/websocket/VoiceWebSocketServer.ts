import { randomUUID } from 'node:crypto';
import { WebSocketServer, WebSocket } from 'ws';
import { AppError } from '../errors/AppError';
import type {
  AudioChunkMessage,
  ClientMessage,
  ErrorMessage,
  ServerMessage,
  SessionReadyMessage,
} from '../types/messages';
import { VoicePipeline } from '../pipeline/VoicePipeline';

interface SessionState {
  sessionId: string;
  chunks: Buffer[];
  format: AudioChunkMessage['format'];
}

/**
 * Couche transport WebSocket.
 * Gère les messages client, le buffer de session et l'envoi des réponses serveur.
 */
export class VoiceWebSocketServer {
  private readonly wsServer: WebSocketServer;

  constructor(port: number, path: string, private readonly pipeline: VoicePipeline) {
    this.wsServer = new WebSocketServer({ port, path });
  }

  public start(): void {
    this.wsServer.on('connection', (socket) => {
      const state: SessionState = {
        sessionId: randomUUID(),
        chunks: [],
        format: 'wav',
      };

      this.send(socket, { type: 'session.ready', sessionId: state.sessionId });

      socket.on('message', async (raw) => {
        try {
          const message = this.parseMessage(raw.toString());
          await this.handleMessage(socket, state, message);
        } catch (error) {
          this.sendError(socket, error);
        }
      });
    });
  }

  public stop(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.wsServer.close((err) => {
        if (err) {
          reject(err);
          return;
        }
        resolve();
      });
    });
  }

  private parseMessage(raw: string): ClientMessage {
    try {
      return JSON.parse(raw) as ClientMessage;
    } catch {
      throw new AppError('INVALID_JSON', 'Message JSON invalide.');
    }
  }

  private async handleMessage(socket: WebSocket, state: SessionState, message: ClientMessage): Promise<void> {
    switch (message.type) {
      case 'session.start': {
        if (message.sessionId) {
          state.sessionId = message.sessionId;
        }
        state.chunks = [];
        const payload: SessionReadyMessage = { type: 'session.ready', sessionId: state.sessionId };
        this.send(socket, payload);
        return;
      }
      case 'audio.chunk': {
        state.format = message.format;
        state.chunks.push(Buffer.from(message.chunkBase64, 'base64'));
        return;
      }
      case 'audio.end': {
        const result = await this.pipeline.run(state.chunks, state.format);
        this.send(socket, { type: 'transcript.final', text: result.transcript });
        this.send(socket, { type: 'llm.response', text: result.llmResponse });
        this.send(socket, {
          type: 'audio.response',
          format: result.outputFormat,
          audioBase64: result.synthesizedAudio.toString('base64'),
        });
        state.chunks = [];
        return;
      }
      default:
        throw new AppError('UNSUPPORTED_MESSAGE', `Type de message non géré: ${(message as { type: string }).type}`);
    }
  }

  private send(socket: WebSocket, message: ServerMessage): void {
    socket.send(JSON.stringify(message));
  }

  private sendError(socket: WebSocket, error: unknown): void {
    const payload: ErrorMessage =
      error instanceof AppError
        ? { type: 'error', code: error.code, message: error.message, details: error.details }
        : { type: 'error', code: 'INTERNAL_ERROR', message: 'Erreur interne du serveur.' };

    this.send(socket, payload);
  }
}
