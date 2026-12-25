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
// Outside the component: the same array on every render.
const FORMATS: 'qr-code'[] = ['qr-code'];
export function ScanScreen({ navigation }: RootProps<'Scan'>) {
  const { hasPermission, requestPermission } = useCameraPermission();
  const isFocused = useIsFocused();
  const setCode = useCaptureStore((s) => s.setCode);
  const done = useRef(false); // the camera sees the same QR many times: handle it once
  const output = useBarcodeScannerOutput({
    barcodeFormats: FORMATS,
    onBarcodeScanned: (barcodes) => {
      const value = barcodes[0]?.rawValue;
      if (value === undefined || done.current) return;
      done.current = true;
      setCode(value);
      navigation.goBack();
    },
    onError: (error) => console.warn(error.message),
  });
  useEffect(() => {
    if (!hasPermission) void requestPermission();
  }, [hasPermission, requestPermission]);
  return (<AppLayout title="Scanner" onBack={() => navigation.goBack()} scrollable={false} safeEdges={['top', 'bottom']}>
{hasPermission ? (
<View style={styles.preview}>
<Camera style={StyleSheet.absoluteFill} device="back" isActive={isFocused} outputs={[output]} />
</View>
) : (
<>
<StateView kind="empty" emoji="🔒" message="Autorisez la caméra pour scanner un QR code." />
<Button label="Ouvrir les réglages" onPress={() => void Linking.openSettings()} />
</>
)}
</AppLayout>
);
}
const styles = StyleSheet.create({ preview: { flex: 1, overflow: 'hidden' } });