import { AppError } from '../../errors/AppError';

/**
 * Contrat LLM pour permettre le remplacement de la logique de génération.
 */
export interface ILlmService {
  generateResponse(input: string): Promise<string>;
}

/**
 * Implémentation LLM de démonstration.
 * Remplacer cette classe par un client OpenAI/Anthropic/Mistral si nécessaire.
 */
export class LlmService implements ILlmService {
  public async generateResponse(input: string): Promise<string> {
    const normalized = input.trim();
    if (!normalized) {
      throw new AppError('LLM_EMPTY_INPUT', 'Le prompt LLM est vide.');
    }

    return `Réponse IA: ${normalized}`;
  }
}
