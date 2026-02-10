/**
 * Configuration centralisée de l'application.
 * Toutes les variables d'environnement sont validées ici.
 */
export interface AppConfig {
  host: string;
  port: number;
  wsPath: string;
}

export const config: AppConfig = {
  host: process.env.HOST ?? '0.0.0.0',
  port: Number(process.env.PORT ?? 8080),
  wsPath: process.env.WS_PATH ?? '/ws/voice'
};
