import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import { ArrowLeft, ImagePlus } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { RootStackParamList } from '../../../core/navigation/types';
import { AppButton, AppText, Card, Header, IconButton, Input, Screen } from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { createPlant } from '../data/plantRepository';

type Props = NativeStackScreenProps<RootStackParamList, 'AddPlant'>;

export function AddPlantScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [name, setName] = useState('');
  const [addedDate, setAddedDate] = useState(today);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      setError('Photo library permission is required to attach a plant image.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0]?.uri ?? null);
      setError(null);
    }
  }

  function isValidDate(value: string) {
    const parsed = new Date(`${value}T00:00:00`);

    return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(parsed.getTime());
  }

  async function savePlant() {
    if (!name.trim()) {
      setError('Plant name is required.');
      return;
    }

    if (!isValidDate(addedDate)) {
      setError('Use date format YYYY-MM-DD.');
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      const plant = await createPlant({
        name,
        addedDate: `${addedDate}T00:00:00.000Z`,
        imageUri,
      });

      navigation.replace('PlantDetails', { plantId: plant.id });
    } catch (saveError) {
      console.warn('GrowGreen save plant warning:', saveError);
      setError('Plant could not be saved. Try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Screen>
      <Header
        title="Add Plant"
        subtitle="Add the plant once. Its age is calculated automatically."
        leading={
          <IconButton
            accessibilityLabel="Go back"
            icon={<ArrowLeft size={20} color={theme.colors.text} />}
            onPress={() => navigation.goBack()}
          />
        }
      />
      <Input
        label="Plant Name"
        placeholder="Example: Guava"
        value={name}
        onChangeText={setName}
        returnKeyType="next"
      />
      <Input
        label="Purchase / Added Date"
        placeholder="YYYY-MM-DD"
        value={addedDate}
        onChangeText={setAddedDate}
        keyboardType="numbers-and-punctuation"
      />

      <Card style={styles.imageCard}>
        <View style={styles.imageRow}>
          <View
            style={[
              styles.preview,
              {
                backgroundColor: theme.colors.primarySoft,
                borderRadius: theme.radius.lg,
              },
            ]}
          >
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
            ) : (
              <ImagePlus size={24} color={theme.colors.primary} />
            )}
          </View>
          <View style={styles.imageCopy}>
            <AppText variant="body">Optional Plant Image</AppText>
            <AppText variant="caption" muted>
              Stored locally on this phone.
            </AppText>
          </View>
        </View>
        <AppButton variant="secondary" onPress={pickImage} style={{ marginTop: theme.spacing.md }}>
          Choose Image
        </AppButton>
      </Card>

      {error ? (
        <AppText variant="caption" style={{ color: theme.colors.danger, marginTop: theme.spacing.md }}>
          {error}
        </AppText>
      ) : null}

      <AppButton disabled={isSaving} onPress={savePlant} style={{ marginTop: theme.spacing.xl }}>
        {isSaving ? 'Saving...' : 'Save Plant'}
      </AppButton>
    </Screen>
  );
}

const styles = StyleSheet.create({
  imageCard: {
    marginTop: 4,
  },
  imageRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  preview: {
    alignItems: 'center',
    height: 72,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 72,
  },
  previewImage: {
    height: '100%',
    width: '100%',
  },
  imageCopy: {
    flex: 1,
    marginLeft: 14,
  },
});
