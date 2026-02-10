import { AppError } from '../../errors/AppError';

/**
 * Contrat STT pour faciliter l'injection d'implémentations externes (API cloud, modèle local...).
 */
export interface ISttService {
  transcribe(chunks: Buffer[]): Promise<string>;
}

/**
 * Implémentation STT de démonstration.
 * - Concatène les buffers audio
 * - Tente un décodage UTF-8 afin de simplifier les tests locaux
 */
export class SttService implements ISttService {
  public async transcribe(chunks: Buffer[]): Promise<string> {
    if (chunks.length === 0) {
      throw new AppError('STT_EMPTY_STREAM', 'Aucun chunk audio reçu pour la transcription.');
    }

    const merged = Buffer.concat(chunks);
    const text = merged.toString('utf8').trim();

    if (!text) {
      throw new AppError('STT_NO_TEXT', 'La transcription a échoué: texte vide.');
    }

    return text;
  }
}
