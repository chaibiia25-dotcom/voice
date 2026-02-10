import { AppError } from '../../src/errors/AppError';
import { MockLlmService } from '../../src/services/llm/LlmService';

describe('MockLlmService', () => {
  it('should generate a response', async () => {
    const service = new MockLlmService();
    const response = await service.generateResponse('test prompt');

    expect(response).toContain('test prompt');
  });

  it('should throw AppError for empty prompt', async () => {
    const service = new MockLlmService();

    await expect(service.generateResponse('  ')).rejects.toBeInstanceOf(AppError);
  });
});
