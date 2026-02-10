/**
 * Configuration centralisée du backend.
 * Toutes les variables d'environnement sont validées ici
 * pour éviter de disperser la logique de configuration.
 */
export const config = {
  port: Number(process.env.PORT ?? 8080),
  wsPath: process.env.WS_PATH ?? '/ws/voice',
};
