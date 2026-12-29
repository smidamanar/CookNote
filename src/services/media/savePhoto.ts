
import { fs } from 'react-native-blob-util';

/**
 * Copies a temporary photo into permanent app storage.
 * Supports camera file paths and gallery file URIs.
 */
export async function savePhoto(
  uri: string,
  originalFileName?: string | null,
): Promise<string> {
  if (!uri) {
    throw new Error('Aucune photo à enregistrer.');
  }

  const extensionSource = originalFileName || uri.split(/[?#]/)[0] || '';
  const extension =
    extensionSource.match(/\.([a-zA-Z0-9]+)$/)?.[1]?.toLowerCase() ?? 'jpg';

  const destination =
    `${fs.dirs.DocumentDir}/photo-${Date.now()}.${extension}`;

  try {
    await fs.cp(uri, destination);
    return `file://${destination}`;
  } catch (error) {
    console.error('Photo copy failed:', error);
    throw new Error('Impossible d’enregistrer la photo.');
  }
}
