/**
 * Formats audio supportés par le backend.
 */
export type AudioFormat = 'pcm16' | 'wav' | 'mp3';

/**
 * Message client: démarre explicitement une session de streaming audio.
 */
export interface SessionStartMessage {
  type: 'session.start';
  sessionId?: string;
}

/**
 * Message client: envoi d'un chunk audio encodé en base64.
 */
export interface AudioChunkMessage {
  type: 'audio.chunk';
  chunkBase64: string;
  format: AudioFormat;
  sampleRate: number;
  sequence: number;
}

/**
 * Message client: marque la fin du flux audio pour lancer le pipeline STT->LLM->TTS.
 */
export interface AudioEndMessage {
  type: 'audio.end';
}

export type ClientMessage = SessionStartMessage | AudioChunkMessage | AudioEndMessage;

/**
 * Message serveur: session active et prête à recevoir des chunks.
 */
export interface SessionReadyMessage {
  type: 'session.ready';
  sessionId: string;
}

/**
 * Message serveur: transcription finale du flux audio.
 */
export interface TranscriptMessage {
  type: 'transcript.final';
  text: string;
}

/**
 * Message serveur: réponse textuelle produite par le LLM.
 */
export interface LlmResponseMessage {
  type: 'llm.response';
  text: string;
}

/**
 * Message serveur: audio synthétisé par TTS encodé en base64.
 */
export interface AudioResponseMessage {
  type: 'audio.response';
  audioBase64: string;
  format: AudioFormat;
}

/**
 * Message serveur: erreur fonctionnelle/technique standardisée.
 */
export interface ErrorMessage {
  type: 'error';
  code: string;
  message: string;
  details?: unknown;
}

export type ServerMessage =
  | SessionReadyMessage
  | TranscriptMessage
  | LlmResponseMessage
  | AudioResponseMessage
  | ErrorMessage;
