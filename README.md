# Voice Backend (Node.js + TypeScript)

Backend temps réel pour un agent IA vocal avec pipeline **STT -> LLM -> TTS** via WebSocket.

## Fonctionnalités
- API WebSocket pour réception de flux audio (`audio.chunk`)
- Transcription (module STT)
- Génération de réponse (module LLM)
- Synthèse audio de la réponse (module TTS)
- Architecture modulaire avec séparation des responsabilités
- TypeScript strict + gestion d'erreurs standardisée
- Tests unitaires et test d'intégration WebSocket

## Arborescence

```text
.
├── docs/
│   └── websocket-api.md
├── examples/
│   └── websocket-client.ts
├── src/
│   ├── config/
│   │   └── index.ts
│   ├── errors/
│   │   └── AppError.ts
│   ├── modules/
│   │   ├── llm/
│   │   │   └── LlmService.ts
│   │   ├── stt/
│   │   │   └── SttService.ts
│   │   └── tts/
│   │       └── TtsService.ts
│   ├── pipeline/
│   │   └── VoicePipeline.ts
│   ├── types/
│   │   └── messages.ts
│   ├── websocket/
│   │   └── VoiceWebSocketServer.ts
│   └── server.ts
├── tests/
│   ├── modules/
│   │   ├── llm.test.ts
│   │   ├── stt.test.ts
│   │   └── tts.test.ts
│   ├── pipeline/
│   │   └── voicePipeline.test.ts
│   └── websocket/
│       └── voiceWebSocketServer.test.ts
├── jest.config.ts
├── package.json
└── tsconfig.json
```

## Prérequis
- Node.js 20+
- npm 10+

## Installation
```bash
npm install
```

## Lancer le serveur
```bash
npm run dev
```

Serveur par défaut:
- `ws://localhost:8080/ws/voice`

Variables d'environnement:
- `PORT` (défaut `8080`)
- `WS_PATH` (défaut `/ws/voice`)

## Build production
```bash
npm run build
npm start
```

## Tests
```bash
npm test
```

## Exemple client WebSocket
Exécuter un client de démonstration:
```bash
npx ts-node examples/websocket-client.ts
```

## Documentation API
Voir `docs/websocket-api.md` pour:
- Endpoint WebSocket
- Format des messages client/serveur
- Structures de données
- Cas d'erreurs
