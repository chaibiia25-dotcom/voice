import { VoicePipeline } from '../../src/pipeline/VoicePipeline';
import { MockLlmService } from '../../src/services/llm/LlmService';
import { MockSttService } from '../../src/services/stt/SttService';
import { MockTtsService } from '../../src/services/tts/TtsService';

describe('VoicePipeline', () => {
  it('should process chunks through stt, llm and tts', async () => {
    const pipeline = new VoicePipeline(new MockSttService(), new MockLlmService(), new MockTtsService());

    const result = await pipeline.processAudio([{ sequence: 1, data: Buffer.from('salut') }]);

    expect(result.transcription).toBe('salut');
    expect(result.responseText).toContain('salut');
    expect(result.responseAudio.audio.length).toBeGreaterThan(0);
  });
});
