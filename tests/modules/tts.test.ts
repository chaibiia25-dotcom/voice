import { TtsService } from '../../src/modules/tts/TtsService';

describe('TtsService', () => {
  it('synthétise un buffer audio', async () => {
    const service = new TtsService();
    const result = await service.synthesize('Réponse IA', 'wav');
    expect(Buffer.isBuffer(result)).toBe(true);
    expect(result.toString('utf8')).toContain('Réponse IA');
  });

  it('lève une erreur pour un texte vide', async () => {
    const service = new TtsService();
    await expect(service.synthesize('')).rejects.toMatchObject({ code: 'TTS_EMPTY_TEXT' });
  });
});
