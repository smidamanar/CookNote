
import { Image, StyleSheet, View, type DimensionValue } from 'react-native';
import { catalogImages } from '@assets/images';
import { AppIcon } from '@/components/atoms';
import { categoryMeta, radius } from '@/theme';
import type { Category } from '@/types';

type Props = {
  image: string;
  category: Category;
  height: number;
  width?: DimensionValue;
};

export function RecipeImage({
  image,
  category,
  height,
  width = '100%',
}: Props) {
  const source = image.startsWith('file://')
    ? { uri: image }
    : catalogImages[image];

  const size = { height, width };

  if (source !== undefined) {
    return (
      <Image
        source={source}
        style={[styles.image, size]}
        resizeMode="cover"
      />
    );
  }

  const meta = categoryMeta[category];

  return (
    <View
      style={[
        styles.image,
        styles.tile,
        size,
        { backgroundColor: meta.color },
      ]}
    >
      <AppIcon name={meta.icon} size={height * 0.45} color="#FFFFFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: radius.md,
  },
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
