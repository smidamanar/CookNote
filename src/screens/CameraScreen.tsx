
import { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Camera, useCameraPermission, usePhotoOutput } from 'react-native-vision-camera';

import { AppIcon, Button, AppText } from '@/components/atoms';
import { AppLayout } from '@/components/templates';
import type { RootProps } from '@/navigation/types';
import { savePhoto } from '@/services/media/savePhoto';
import { useCaptureStore } from '@/store/useCaptureStore';
import { toMessage } from '@/utils/id';

export function CameraScreen({ navigation }: RootProps<'Camera'>) {
  const { hasPermission, requestPermission } = useCameraPermission();
  const photoOutput = usePhotoOutput();
  const isFocused = useIsFocused();

  const setPhoto = useCaptureStore(state => state.setPhoto);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!hasPermission) {
      requestPermission().catch(error => {
        Alert.alert('Caméra', toMessage(error));
      });
    }
  }, [hasPermission, requestPermission]);

  async function capture() {
    if (busy) {
      return;
    }

    setBusy(true);

    try {
      const { filePath } = await photoOutput.capturePhotoToFile({}, {});
      const savedPhoto = await savePhoto(filePath);

      setPhoto(savedPhoto);
      navigation.goBack();
    } catch (error) {
      setBusy(false);
      Alert.alert('Caméra', toMessage(error));
    }
  }

  function openSettings() {
    Linking.openSettings().catch(error => {
      Alert.alert('Paramètres', toMessage(error));
    });
  }

  if (!hasPermission) {
    return (
      <AppLayout
        title="Caméra"
        onBack={() => navigation.goBack()}
      >
        <AppText>
          L'accès à la caméra est nécessaire pour prendre vos plats en photo.
        </AppText>

        <Button
          label="Ouvrir les réglages"
          icon="settings"
          onPress={openSettings}
        />
      </AppLayout>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device="back"
        isActive={isFocused}
        outputs={[photoOutput]}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Prendre une photo"
        disabled={busy}
        onPress={capture}
        style={[styles.shutter, busy && styles.shutterBusy]}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Fermer"
        hitSlop={16}
        onPress={() => navigation.goBack()}
        style={styles.close}
      >
        <AppIcon name="close" size={28} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  shutter: {
    position: 'absolute',
    bottom: 48,
    alignSelf: 'center',
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFFFFF',
    borderWidth: 6,
    borderColor: '#F4511E',
  },
  shutterBusy: {
    opacity: 0.4,
  },
  close: {
    position: 'absolute',
    top: 48,
    left: 24,
  },
});
