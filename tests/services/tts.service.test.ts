import { AppError } from '../../src/errors/AppError';
import { MockTtsService } from '../../src/services/tts/TtsService';

describe('MockTtsService', () => {
  it('should synthesize text to audio-like buffer', async () => {
    const service = new MockTtsService();
    const result = await service.synthesize('bonjour');

    expect(result.mimeType).toBe('audio/wav');
    expect(result.audio.toString('utf-8')).toContain('bonjour');
  });

  it('should throw AppError for empty text', async () => {
    const service = new MockTtsService();

    await expect(service.synthesize('')).rejects.toBeInstanceOf(AppError);
  });
});
