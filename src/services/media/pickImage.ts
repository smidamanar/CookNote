import { launchImageLibrary } from 'react-native-image-picker';
import { savePhoto } from './savePhoto';
/** Returns null when the user cancels. */
export async function pickImage(): Promise<string | null> {
  const result = await launchImageLibrary({
    mediaType: 'photo',
    selectionLimit: 1,
    quality: 0.8,
  });
  const uri = result.assets?.[0]?.uri;
  return uri === undefined ? null : savePhoto(uri);
}
