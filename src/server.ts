import http from 'http';
import { config } from './config/env';
import { VoicePipeline } from './pipeline/VoicePipeline';
import { MockLlmService } from './services/llm/LlmService';
import { MockSttService } from './services/stt/SttService';
import { MockTtsService } from './services/tts/TtsService';
import { logger } from './utils/logger';
import { VoiceWebSocketGateway } from './websocket/VoiceWebSocketServer';

/**
 * Point d'entrée de l'application backend.
 */
const startServer = (): void => {
  const server = http.createServer((req, res) => {
    // Endpoint HTTP utilitaire pour monitoring.
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok' }));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  });

  const pipeline = new VoicePipeline(new MockSttService(), new MockLlmService(), new MockTtsService());
  const wsGateway = new VoiceWebSocketGateway(server, config.wsPath, pipeline);
  wsGateway.start();

  server.listen(config.port, config.host, () => {
    logger.info('Voice backend started.', {
      http: `http://${config.host}:${config.port}`,
      ws: `ws://${config.host}:${config.port}${config.wsPath}`
    });
  });
};

startServer();
