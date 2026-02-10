import WebSocket from 'ws';
import { LlmService } from '../../src/modules/llm/LlmService';
import { SttService } from '../../src/modules/stt/SttService';
import { TtsService } from '../../src/modules/tts/TtsService';
import { VoicePipeline } from '../../src/pipeline/VoicePipeline';
import { VoiceWebSocketServer } from '../../src/websocket/VoiceWebSocketServer';

describe('VoiceWebSocketServer', () => {
  it('retourne transcript, réponse LLM et audio', async () => {
    const pipeline = new VoicePipeline(new SttService(), new LlmService(), new TtsService());
    const port = 18080;
    const path = '/ws/test';
    const server = new VoiceWebSocketServer(port, path, pipeline);
    server.start();

    const messages: unknown[] = [];

    await new Promise<void>((resolve, reject) => {
      const ws = new WebSocket(`ws://localhost:${port}${path}`);

      ws.on('message', (raw) => {
        const parsed = JSON.parse(raw.toString());
        messages.push(parsed);

        if ((parsed as { type: string }).type === 'session.ready') {
          ws.send(
            JSON.stringify({
              type: 'audio.chunk',
              chunkBase64: Buffer.from('test vocal', 'utf8').toString('base64'),
              format: 'wav',
              sampleRate: 16000,
              sequence: 1,
            }),
          );
          ws.send(JSON.stringify({ type: 'audio.end' }));
        }

        if ((parsed as { type: string }).type === 'audio.response') {
          ws.close();
          resolve();
        }
      });

      ws.on('error', reject);
    });

    await server.stop();

    expect(messages.some((msg) => (msg as { type: string }).type === 'transcript.final')).toBe(true);
    expect(messages.some((msg) => (msg as { type: string }).type === 'llm.response')).toBe(true);
    expect(messages.some((msg) => (msg as { type: string }).type === 'audio.response')).toBe(true);
  });
});
