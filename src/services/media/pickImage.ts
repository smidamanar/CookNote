
import { launchImageLibrary } from 'react-native-image-picker';
import { savePhoto } from './savePhoto';

/** Returns null when the user cancels. */
export async function pickImage(): Promise<string | null> {
  const result = await launchImageLibrary({
    mediaType: 'photo',
    selectionLimit: 1,
    quality: 0.8,
  });

  if (result.didCancel) {
    return null;
  }

  if (result.errorCode) {
    throw new Error(result.errorMessage || 'Impossible de sélectionner la photo.');
  }

  const asset = result.assets?.[0];

  if (!asset?.uri) {
    return null;
  }

  return savePhoto(asset.uri, asset.fileName);
}
