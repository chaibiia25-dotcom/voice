import { AppError } from '../../src/errors/AppError';
import { MockSttService } from '../../src/services/stt/SttService';

describe('MockSttService', () => {
  it('should transcribe ordered text from chunks', async () => {
    const service = new MockSttService();
    const text = await service.transcribe([
      { sequence: 2, data: Buffer.from('monde') },
      { sequence: 1, data: Buffer.from('bonjour ') }
    ]);

    expect(text).toBe('bonjour monde');
  });

  it('should throw AppError for empty chunks', async () => {
    const service = new MockSttService();

    await expect(service.transcribe([])).rejects.toBeInstanceOf(AppError);
  });
});
