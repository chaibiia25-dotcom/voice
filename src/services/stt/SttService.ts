import { AppError } from '../../errors/AppError';
import { AudioChunk } from '../../types/protocol';

/**
 * Contrat STT : transforme des chunks audio en texte.
 */
export interface SttService {
  transcribe(chunks: AudioChunk[]): Promise<string>;
}

/**
 * Implémentation mock : concatène le contenu UTF-8 des buffers.
 * Utile pour tests locaux avant branchement d'un provider STT réel.
 */
export class MockSttService implements SttService {
  async transcribe(chunks: AudioChunk[]): Promise<string> {
    if (!chunks.length) {
      throw new AppError('No audio chunks provided.', 'STT_EMPTY_INPUT');
    }

    const ordered = [...chunks].sort((a, b) => a.sequence - b.sequence);
    const text = Buffer.concat(ordered.map((chunk) => chunk.data)).toString('utf-8').trim();

    if (!text) {
      throw new AppError('Audio could not be transcribed.', 'STT_TRANSCRIPTION_EMPTY');
    }

    return text;
  }
}
