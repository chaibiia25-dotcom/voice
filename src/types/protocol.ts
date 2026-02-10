/**
 * Structure d'un bloc audio reçu du client.
 */
export interface AudioChunkPayload {
  chunkBase64: string;
  sequence: number;
  isFinal?: boolean;
}

/**
 * Modèle interne représentant un chunk audio décodé.
 */
export interface AudioChunk {
  sequence: number;
  data: Buffer;
}

export interface AudioEndPayload {
  reason?: string;
}

/**
 * Messages autorisés depuis le client vers le serveur.
 */
export type ClientMessage =
  | { type: 'audio_chunk'; payload: AudioChunkPayload }
  | { type: 'audio_end'; payload?: AudioEndPayload }
  | { type: 'ping' };

/**
 * Réponses envoyées du serveur vers le client.
 */
export type ServerMessage =
  | { type: 'ack'; payload: { receivedSequence: number } }
  | { type: 'transcription'; payload: { text: string } }
  | { type: 'response_text'; payload: { text: string } }
  | { type: 'response_audio'; payload: { audioBase64: string; mimeType: string } }
  | { type: 'error'; payload: { code: string; message: string } }
  | { type: 'pong' };

/**
 * Contrat commun pour parser les frames websocket.
 */
export const parseClientMessage = (raw: string): ClientMessage => {
  return JSON.parse(raw) as ClientMessage;
};
