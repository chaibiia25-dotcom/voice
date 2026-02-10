import { AppError } from '../../errors/AppError';
import type { AudioFormat } from '../../types/messages';

/**
 * Contrat TTS pour isoler l'intégration fournisseur audio.
 */
export interface ITtsService {
  synthesize(text: string, format?: AudioFormat): Promise<Buffer>;
}

/**
 * Implémentation TTS de démonstration.
 * Produit un faux binaire audio pour permettre des tests end-to-end en local.
 */
export class TtsService implements ITtsService {
  public async synthesize(text: string, format: AudioFormat = 'wav'): Promise<Buffer> {
    const normalized = text.trim();
    if (!normalized) {
      throw new AppError('TTS_EMPTY_TEXT', 'Impossible de synthétiser un texte vide.');
    }

    return Buffer.from(`[${format}]${normalized}`, 'utf8');
  }
}
