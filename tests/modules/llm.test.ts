import { LlmService } from '../../src/modules/llm/LlmService';

describe('LlmService', () => {
  it('génère une réponse textuelle', async () => {
    const service = new LlmService();
    const result = await service.generateResponse('Bonjour');
    expect(result).toContain('Bonjour');
  });

  it('lève une erreur pour un prompt vide', async () => {
    const service = new LlmService();
    await expect(service.generateResponse('   ')).rejects.toMatchObject({ code: 'LLM_EMPTY_INPUT' });
  });
});
