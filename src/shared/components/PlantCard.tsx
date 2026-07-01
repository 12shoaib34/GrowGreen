import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Leaf } from 'lucide-react-native';

import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { Badge } from './Badge';
import { Card } from './Card';

type PlantCardProps = {
  name: string;
  ageLabel: string;
  imageUri?: string | null;
  onPress?: () => void;
};

export function PlantCard({ ageLabel, imageUri, name, onPress }: PlantCardProps) {
  const { theme } = useAppTheme();

  return (
    <Pressable onPress={onPress} disabled={!onPress} style={({ pressed }) => ({ opacity: pressed ? 0.78 : 1 })}>
      <Card style={styles.card}>
        <View
          style={[
            styles.imageWrap,
            {
              backgroundColor: theme.colors.primarySoft,
              borderRadius: theme.radius.lg,
            },
          ]}
        >
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.image} />
          ) : (
            <Leaf size={24} color={theme.colors.primary} />
          )}
        </View>
        <View style={styles.copy}>
          <AppText variant="subtitle">{name}</AppText>
          <Badge>{ageLabel}</Badge>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
  },
  imageWrap: {
    alignItems: 'center',
    height: 72,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 72,
  },
  image: {
    height: '100%',
    width: '100%',
  },
  copy: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 14,
  },
});
