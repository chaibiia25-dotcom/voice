import http, { IncomingMessage } from 'http';
import { WebSocket, WebSocketServer } from 'ws';
import { AppError, toErrorPayload } from '../errors/AppError';
import { VoicePipeline } from '../pipeline/VoicePipeline';
import { AudioChunk, ClientMessage, parseClientMessage, ServerMessage } from '../types/protocol';
import { logger } from '../utils/logger';

interface SessionState {
  chunks: AudioChunk[];
}

/**
 * Serveur websocket de streaming audio.
 */
export class VoiceWebSocketGateway {
  private readonly wss: WebSocketServer;
  private readonly sessions = new Map<WebSocket, SessionState>();

  constructor(
    private readonly server: http.Server,
    private readonly wsPath: string,
    private readonly pipeline: VoicePipeline
  ) {
    this.wss = new WebSocketServer({ noServer: true });
  }

  start(): void {
    this.server.on('upgrade', (request, socket, head) => {
      const { url } = request;

      if (url !== this.wsPath) {
        socket.destroy();
        return;
      }

      this.wss.handleUpgrade(request, socket, head, (ws) => {
        this.wss.emit('connection', ws, request);
      });
    });

    this.wss.on('connection', (ws: WebSocket, request: IncomingMessage) => {
      logger.info('WebSocket client connected.', { ip: request.socket.remoteAddress });
      this.sessions.set(ws, { chunks: [] });

      ws.on('message', async (raw: Buffer) => {
        await this.handleMessage(ws, raw.toString('utf-8'));
      });

      ws.on('close', () => {
        logger.info('WebSocket client disconnected.');
        this.sessions.delete(ws);
      });

      ws.on('error', (error) => {
        logger.error('WebSocket error.', error);
      });
    });
  }

  private async handleMessage(ws: WebSocket, raw: string): Promise<void> {
    try {
      const message = parseClientMessage(raw);
      await this.routeMessage(ws, message);
    } catch (error) {
      const payload = toErrorPayload(error);
      this.send(ws, { type: 'error', payload });
    }
  }

  private async routeMessage(ws: WebSocket, message: ClientMessage): Promise<void> {
    switch (message.type) {
      case 'ping':
        this.send(ws, { type: 'pong' });
        return;
      case 'audio_chunk':
        this.handleAudioChunk(ws, message.payload.chunkBase64, message.payload.sequence);
        return;
      case 'audio_end':
        await this.handleAudioEnd(ws);
        return;
      default:
        throw new AppError('Unsupported client message type.', 'WS_UNSUPPORTED_MESSAGE');
    }
  }

  private handleAudioChunk(ws: WebSocket, chunkBase64: string, sequence: number): void {
    const session = this.sessions.get(ws);

    if (!session) {
      throw new AppError('Session not found.', 'WS_SESSION_NOT_FOUND');
    }

    const data = Buffer.from(chunkBase64, 'base64');

    if (!data.length) {
      throw new AppError('Audio chunk is empty.', 'WS_EMPTY_CHUNK');
    }

    session.chunks.push({ sequence, data });

    this.send(ws, {
      type: 'ack',
      payload: { receivedSequence: sequence }
    });
  }

  private async handleAudioEnd(ws: WebSocket): Promise<void> {
    const session = this.sessions.get(ws);

    if (!session) {
      throw new AppError('Session not found.', 'WS_SESSION_NOT_FOUND');
    }

    const chunks = [...session.chunks];
    session.chunks = [];

    const result = await this.pipeline.processAudio(chunks);

    this.send(ws, { type: 'transcription', payload: { text: result.transcription } });
    this.send(ws, { type: 'response_text', payload: { text: result.responseText } });
    this.send(ws, {
      type: 'response_audio',
      payload: {
        audioBase64: result.responseAudio.audio.toString('base64'),
        mimeType: result.responseAudio.mimeType
      }
    });
  }

  private send(ws: WebSocket, message: ServerMessage): void {
    ws.send(JSON.stringify(message));
  }
}
