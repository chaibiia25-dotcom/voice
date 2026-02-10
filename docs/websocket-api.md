# WebSocket API - Voice Backend

## Endpoint
- **URL**: `ws://<host>:<port>/ws/voice`
- **Protocol**: WebSocket (messages JSON UTF-8)

## Flux standard
1. Le serveur envoie `session.ready` après connexion.
2. Le client envoie `audio.chunk` (un ou plusieurs chunks).
3. Le client envoie `audio.end`.
4. Le serveur répond avec:
   - `transcript.final`
   - `llm.response`
   - `audio.response`

## Messages client

### `session.start`
```json
{
  "type": "session.start",
  "sessionId": "facultatif"
}
```

### `audio.chunk`
```json
{
  "type": "audio.chunk",
  "chunkBase64": "...",
  "format": "wav",
  "sampleRate": 16000,
  "sequence": 1
}
```

### `audio.end`
```json
{
  "type": "audio.end"
}
```

## Messages serveur

### `session.ready`
```json
{
  "type": "session.ready",
  "sessionId": "uuid"
}
```

### `transcript.final`
```json
{
  "type": "transcript.final",
  "text": "Transcription finale"
}
```

### `llm.response`
```json
{
  "type": "llm.response",
  "text": "Réponse générée"
}
```

### `audio.response`
```json
{
  "type": "audio.response",
  "audioBase64": "...",
  "format": "wav"
}
```

### `error`
```json
{
  "type": "error",
  "code": "STT_EMPTY_STREAM",
  "message": "Aucun chunk audio reçu pour la transcription.",
  "details": null
}
```
