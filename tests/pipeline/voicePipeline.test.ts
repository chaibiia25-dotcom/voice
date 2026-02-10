import { VoicePipeline } from '../../src/pipeline/VoicePipeline';
import { LlmService } from '../../src/modules/llm/LlmService';
import { SttService } from '../../src/modules/stt/SttService';
import { TtsService } from '../../src/modules/tts/TtsService';

describe('VoicePipeline', () => {
  it('enchaîne STT -> LLM -> TTS', async () => {
    const pipeline = new VoicePipeline(new SttService(), new LlmService(), new TtsService());
    const result = await pipeline.run([Buffer.from('Bonjour backend')], 'wav');

    expect(result.transcript).toBe('Bonjour backend');
    expect(result.llmResponse).toContain('Bonjour backend');
    expect(result.synthesizedAudio.toString('utf8')).toContain('Réponse IA');
    expect(result.outputFormat).toBe('wav');
  });
});
