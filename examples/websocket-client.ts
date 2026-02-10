import WebSocket from 'ws';

/**
 * Exemple client minimal.
 * Envoie un "audio" simulé en UTF-8 pour démontrer le flux complet.
 */
const ws = new WebSocket('ws://localhost:8080/ws/voice');

ws.on('open', () => {
  ws.send(JSON.stringify({ type: 'session.start', sessionId: 'demo-session' }));

  const fakeAudio = Buffer.from('Bonjour IA, peux-tu me répondre ?', 'utf8').toString('base64');

  ws.send(
    JSON.stringify({
      type: 'audio.chunk',
      chunkBase64: fakeAudio,
      format: 'wav',
      sampleRate: 16000,
      sequence: 1,
    }),
  );

  ws.send(JSON.stringify({ type: 'audio.end' }));
});

ws.on('message', (raw) => {
  process.stdout.write(`RECV: ${raw.toString()}\n`);
});

ws.on('error', (error) => {
  process.stderr.write(`WebSocket error: ${String(error)}\n`);
});
