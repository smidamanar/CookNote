import { useEffect, useState } from 'react';
import { Alert, Linking, Pressable, StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Camera, useCameraPermission, usePhotoOutput } from 'react-native-vision-camera';
import { AppText, Button } from '@/components/atoms';
import { AppLayout } from '@/components/templates';
import type { RootProps } from '@/navigation/types';
import { savePhoto } from '@/services/media/savePhoto';
import { useCaptureStore } from '@/store/useCaptureStore';
import { toMessage } from '@/utils/id';
export function CameraScreen({ navigation }: RootProps<'Camera'>) {
  const { hasPermission, requestPermission } = useCameraPermission();
  const photoOutput = usePhotoOutput();
  const isFocused = useIsFocused();
  const setPhoto = useCaptureStore((s) => s.setPhoto);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!hasPermission) void requestPermission();
  }, [hasPermission, requestPermission]);
  async function capture() {
    setBusy(true);
    try {
      const { filePath } = await photoOutput.capturePhotoToFile({}, {});
      setPhoto(await savePhoto(filePath));
      navigation.goBack();
    } catch (error) {
      setBusy(false);
      Alert.alert('Caméra', toMessage(error));
    }
  }
  if (!hasPermission) {
    return (
      <AppLayout title="Caméra" onBack={() => navigation.goBack()}>
        <AppText>L’accès à la caméra est nécessaire pour prendre vos plats en photo.</AppText>
        <Button label="Ouvrir les réglages" onPress={() => void Linking.openSettings()} />
      </AppLayout>
    );
  }
  return (
    <View style={styles.container}>
      <Camera style={StyleSheet.absoluteFill} device="back" isActive={isFocused} outputs={[photoOutput]} />
      <Pressable accessibilityLabel="Prendre une photo" disabled={busy} onPress={() => void capture()} style={[styles.shutter, { 
opacity: busy ? 0.4 : 1 }]} />
      <Pressable accessibilityLabel="Fermer" hitSlop={16} onPress={() => navigation.goBack()} style={styles.close}>
        <AppText variant="hero" style={{ color: '#FFFFFF' }}>✕</AppText>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  shutter: { position: 'absolute', bottom: 48, alignSelf: 'center', width: 76, height: 76, borderRadius: 38, backgroundColor: '#FFFFFF', 
borderWidth: 6, borderColor: '#F4511E' },
  close: { position: 'absolute', top: 48, left: 24 },
});