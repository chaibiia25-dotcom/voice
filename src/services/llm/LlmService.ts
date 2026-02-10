import { AppError } from '../../errors/AppError';

/**
 * Contrat LLM : génère une réponse textuelle à partir d'un prompt.
 */
export interface LlmService {
  generateResponse(prompt: string): Promise<string>;
}

/**
 * Implémentation mock : simule une réponse d'assistant.
 */
export class MockLlmService implements LlmService {
  async generateResponse(prompt: string): Promise<string> {
    const trimmed = prompt.trim();

    if (!trimmed) {
      throw new AppError('Prompt cannot be empty.', 'LLM_EMPTY_PROMPT');
    }

    return `Réponse IA: j'ai bien reçu votre message \"${trimmed}\".`;
  }
}
