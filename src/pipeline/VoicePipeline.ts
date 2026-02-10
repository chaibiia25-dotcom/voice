import type { AudioFormat } from '../types/messages';
import type { ILlmService } from '../modules/llm/LlmService';
import type { ISttService } from '../modules/stt/SttService';
import type { ITtsService } from '../modules/tts/TtsService';

/**
 * Résultat complet du pipeline vocal.
 */
export interface VoicePipelineResult {
  transcript: string;
  llmResponse: string;
  synthesizedAudio: Buffer;
  outputFormat: AudioFormat;
}

/**
 * Orchestrateur applicatif STT -> LLM -> TTS.
 */
export class VoicePipeline {
  constructor(
    private readonly sttService: ISttService,
    private readonly llmService: ILlmService,
    private readonly ttsService: ITtsService,
  ) {}

  public async run(chunks: Buffer[], outputFormat: AudioFormat = 'wav'): Promise<VoicePipelineResult> {
    const transcript = await this.sttService.transcribe(chunks);
    const llmResponse = await this.llmService.generateResponse(transcript);
    const synthesizedAudio = await this.ttsService.synthesize(llmResponse, outputFormat);

    return {
      transcript,
      llmResponse,
      synthesizedAudio,
      outputFormat,
    };
  }
}
