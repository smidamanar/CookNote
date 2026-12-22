import { Image, StyleSheet, Text, View, type DimensionValue } from 'react-native';
import { catalogImages } from '@assets/images';
import { categoryMeta, radius } from '@/theme';
import type { Category } from '@/types';

type Props = { image: string; category: Category; height: number; width?: DimensionValue };

/** Photo if we have one, otherwise a bright tile with the category emoji. */
export function RecipeImage({ image, category, height, width = '100%' }: Props) {
    const source = image.startsWith('file://') ? { uri: image } : catalogImages[image];
    const size = { height, width };
    if (source !== undefined) {
        return <Image source={source} style={[styles.image, size]} resizeMode="cover" />;
    }
    const { emoji, color } = categoryMeta[category];
    return (
        <View style={[styles.image, styles.tile, size, { backgroundColor: color }]}>
            <Text style={{ fontSize: height * 0.5 }}>{emoji}</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    image: { borderRadius: radius.md },
    tile: { alignItems: 'center', justifyContent: 'center' },
});