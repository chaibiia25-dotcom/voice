# API backend vocal

## HTTP

### `GET /health`
Retourne l'état du serveur.

Réponse:
```json
{ "status": "ok" }
```

## WebSocket

### URL
`ws://<host>:<port>/ws/voice`

### Messages client -> serveur

#### `audio_chunk`
```json
{
  "type": "audio_chunk",
  "payload": {
    "sequence": 1,
    "chunkBase64": "...",
    "isFinal": false
  }
}
```

#### `audio_end`
```json
{
  "type": "audio_end",
  "payload": {
    "reason": "end_of_utterance"
  }
}
```

#### `ping`
```json
{ "type": "ping" }
```

### Messages serveur -> client

- `ack`: accusé de réception d'un chunk
- `transcription`: transcription STT
- `response_text`: réponse LLM
- `response_audio`: audio TTS encodé base64 + mime type
- `error`: erreur fonctionnelle ou système
- `pong`: heartbeat
