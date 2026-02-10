/**
 * Erreur applicative standardisée pour exposer
 * un code, un message client et un statut interne.
 */
export class AppError extends Error {
  public readonly code: string;

  public readonly details?: unknown;

  constructor(code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.details = details;
  }
}
