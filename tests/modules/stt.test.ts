import { SttService } from '../../src/modules/stt/SttService';

describe('SttService', () => {
  it('transcrit des chunks en texte', async () => {
    const service = new SttService();
    const result = await service.transcribe([Buffer.from('salut'), Buffer.from(' monde')]);
    expect(result).toBe('salut monde');
  });

  it('lève une erreur si le flux est vide', async () => {
    const service = new SttService();
    await expect(service.transcribe([])).rejects.toMatchObject({ code: 'STT_EMPTY_STREAM' });
  });
});
