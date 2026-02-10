# Voice Agent Backend (Node.js + TypeScript)

Backend modulaire pour un agent vocal temps réel:
- réception de flux audio via WebSocket
- transcription STT
- génération de réponse LLM
- synthèse TTS puis renvoi au client

## Architecture

```text
src/
  config/         # configuration runtime
  errors/         # erreurs applicatives
  pipeline/       # orchestration STT -> LLM -> TTS
  services/       # modules STT, LLM, TTS
  types/          # interfaces TypeScript et protocoles
  utils/          # logger et utilitaires
  websocket/      # gateway WebSocket
  server.ts       # bootstrap HTTP + WS
tests/
  services/       # tests unitaires des services
  pipeline/       # tests unitaires de la pipeline
examples/
  ws-client.ts    # exemple de client WebSocket Node
docs/
  api.md          # documentation endpoint + payloads
```

## Pré-requis

- Node.js 20+
- npm 10+

## Installation

```bash
npm install
```

## Exécution

### Développement

```bash
npm run dev
```

### Build + production

```bash
npm run build
npm start
```

Variables d'environnement (optionnelles):
- `HOST` (défaut: `0.0.0.0`)
- `PORT` (défaut: `8080`)
- `WS_PATH` (défaut: `/ws/voice`)

## Tests

```bash
npm test
npm run lint
```

## Exemple d'appel WebSocket côté client

### Option 1: script Node.js prêt à l'emploi

```bash
npx tsx examples/ws-client.ts
```

### Option 2: exemple navigateur

```js
const ws = new WebSocket('ws://localhost:8080/ws/voice');

ws.onopen = () => {
  const fakeAudio = btoa('bonjour assistant');
  ws.send(JSON.stringify({
    type: 'audio_chunk',
    payload: { sequence: 1, chunkBase64: fakeAudio }
  }));
  ws.send(JSON.stringify({ type: 'audio_end' }));
};

ws.onmessage = (event) => {
  console.log('Server message:', event.data);
};
```

## Documentation API

Consulter `docs/api.md` pour les endpoints et structures de messages.

## Notes de production

Les services actuels (`MockSttService`, `MockLlmService`, `MockTtsService`) sont des implémentations de démonstration. Pour la production, remplacez-les par des adapters provider (OpenAI, Deepgram, ElevenLabs, etc.) en conservant les interfaces.
