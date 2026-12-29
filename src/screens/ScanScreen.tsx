
import { useEffect, useRef } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Camera, useCameraPermission } from 'react-native-vision-camera';
import { useBarcodeScannerOutput } from 'react-native-vision-camera-barcode-scanner';

import { Button } from '@/components/atoms';
import { StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { RootProps } from '@/navigation/types';
import { useCaptureStore } from '@/store/useCaptureStore';

const FORMATS: 'qr-code'[] = ['qr-code'];

export function ScanScreen({ navigation }: RootProps<'Scan'>) {
  const { hasPermission, requestPermission } = useCameraPermission();
  const isFocused = useIsFocused();

  const setCode = useCaptureStore(state => state.setCode);
  const done = useRef(false);

  const output = useBarcodeScannerOutput({
    barcodeFormats: FORMATS,
    onBarcodeScanned: barcodes => {
      const value = barcodes[0]?.rawValue;

      if (value === undefined || done.current) {
        return;
      }

      done.current = true;
      setCode(value);
      navigation.goBack();
    },
    onError: error => console.warn(error.message),
  });

  useEffect(() => {
    if (!hasPermission) {
      requestPermission().catch(caughtError => {
        console.warn('Camera permission error:', caughtError);
      });
    }
  }, [hasPermission, requestPermission]);

  async function openSettings() {
    try {
      await Linking.openSettings();
    } catch (caughtError) {
      console.warn('Unable to open settings:', caughtError);
    }
  }

  return (
    <AppLayout
      title="Scanner"
      onBack={() => navigation.goBack()}
      scrollable={false}
      safeEdges={['top', 'bottom']}
    >
      {hasPermission ? (
        <View style={styles.preview}>
          <Camera
            style={StyleSheet.absoluteFill}
            device="back"
            isActive={isFocused}
            outputs={[output]}
          />
        </View>
      ) : (
        <>
          <StateView
            kind="empty"
            icon="qr"
            message="Autorisez la caméra pour scanner un QR code."
          />

          <Button
            label="Ouvrir les réglages"
            icon="settings"
            onPress={openSettings}
          />
        </>
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  preview: {
    flex: 1,
    overflow: 'hidden',
  },
});
