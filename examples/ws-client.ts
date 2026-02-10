import WebSocket from 'ws';

/**
 * Exemple client Node.js pour envoyer un flux audio simulé en base64.
 */
const ws = new WebSocket('ws://localhost:8080/ws/voice');

ws.on('open', () => {
  const audioBytes = Buffer.from('bonjour assistant', 'utf-8');

  ws.send(
    JSON.stringify({
      type: 'audio_chunk',
      payload: {
        sequence: 1,
        chunkBase64: audioBytes.toString('base64')
      }
    })
  );

  ws.send(JSON.stringify({ type: 'audio_end' }));
});

ws.on('message', (data) => {
  console.log('Message serveur:', data.toString());
});

ws.on('error', (error) => {
  console.error('Erreur websocket:', error);
});
