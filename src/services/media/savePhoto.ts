import { keepLocalCopy } from '@react-native-documents/picker';
/** Copies a temporary photo into the app's documents folder, so it survives restarts. */
export async function savePhoto(uri: string): Promise<string> {
  const source = uri.startsWith('/') ? `file://${uri}` : uri;
  const [copy] = await keepLocalCopy({
    files: [{ uri: source, fileName: `photo-${Date.now()}.jpg` }],
    destination: 'documentDirectory',
  });
  if (copy.status !== 'success')
    throw new Error('Impossible d’enregistrer la photo');
  return copy.localUri;
}
