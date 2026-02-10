import { config } from './config';
import { LlmService } from './modules/llm/LlmService';
import { SttService } from './modules/stt/SttService';
import { TtsService } from './modules/tts/TtsService';
import { VoicePipeline } from './pipeline/VoicePipeline';
import { VoiceWebSocketServer } from './websocket/VoiceWebSocketServer';

/**
 * Point d'entrée backend.
 * Assemble les dépendances et démarre le serveur WebSocket.
 */
const pipeline = new VoicePipeline(new SttService(), new LlmService(), new TtsService());
const wsServer = new VoiceWebSocketServer(config.port, config.wsPath, pipeline);

wsServer.start();

process.stdout.write(`Voice WebSocket server listening on ws://localhost:${config.port}${config.wsPath}\n`);
