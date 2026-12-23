export const createId = (prefix: string): string =>
  `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
export const wait = (ms: number): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));
export const toMessage = (error: unknown): string =>
  error instanceof Error ? error.message : 'Une erreur est survenue';
