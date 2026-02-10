import { LlmService } from '../services/llm/LlmService';
import { SttService } from '../services/stt/SttService';
import { TtsAudioResult, TtsService } from '../services/tts/TtsService';
import { AudioChunk } from '../types/protocol';

/**
 * Résultat final de la pipeline vocale.
 */
export interface VoicePipelineResult {
  transcription: string;
  responseText: string;
  responseAudio: TtsAudioResult;
}

/**
 * Orchestration STT -> LLM -> TTS.
 */
export class VoicePipeline {
  constructor(
    private readonly sttService: SttService,
    private readonly llmService: LlmService,
    private readonly ttsService: TtsService
  ) {}

  async processAudio(chunks: AudioChunk[]): Promise<VoicePipelineResult> {
    const transcription = await this.sttService.transcribe(chunks);
    const responseText = await this.llmService.generateResponse(transcription);
    const responseAudio = await this.ttsService.synthesize(responseText);

    return {
      transcription,
      responseText,
      responseAudio
    };
  }
}
