import { AppError } from '../../errors/AppError';

/**
 * Structure de sortie du TTS.
 */
export interface TtsAudioResult {
  audio: Buffer;
  mimeType: string;
}

/**
 * Contrat TTS : transforme un texte en audio.
 */
export interface TtsService {
  synthesize(text: string): Promise<TtsAudioResult>;
}

/**
 * Implémentation mock : encode le texte en buffer.
 */
export class MockTtsService implements TtsService {
  async synthesize(text: string): Promise<TtsAudioResult> {
    const trimmed = text.trim();

    if (!trimmed) {
      throw new AppError('Text cannot be empty for synthesis.', 'TTS_EMPTY_TEXT');
    }

    return {
      audio: Buffer.from(`AUDIO:${trimmed}`, 'utf-8'),
      mimeType: 'audio/wav'
    };
  }
}
