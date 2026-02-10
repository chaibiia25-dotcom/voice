/**
 * Erreur applicative de base avec code machine-friendly.
 */
export class AppError extends Error {
  public readonly code: string;
  public readonly details?: unknown;

  constructor(message: string, code = 'APP_ERROR', details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.details = details;
  }
}

/**
 * Convertit une erreur inconnue vers un message sûr à exposer via WebSocket.
 */
export const toErrorPayload = (error: unknown): { code: string; message: string } => {
  if (error instanceof AppError) {
    return { code: error.code, message: error.message };
  }

  if (error instanceof Error) {
    return { code: 'UNEXPECTED_ERROR', message: error.message };
  }

  return { code: 'UNKNOWN_ERROR', message: 'An unknown error occurred.' };
};
