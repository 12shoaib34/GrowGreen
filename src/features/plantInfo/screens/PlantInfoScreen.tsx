import { BookOpen } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { EmptyState, Header, Screen, SearchBar } from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { PlantInfoCard } from '../components/PlantInfoCard';
import { listPlantInfo } from '../data/plantInfoRepository';

export function PlantInfoScreen() {
  const { theme } = useAppTheme();
  const [query, setQuery] = useState('');
  const plants = useMemo(() => listPlantInfo(), []);
  const filteredPlants = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return plants;
    }

    return plants.filter((plant) => {
      const searchableText = [
        plant.name,
        plant.scientificName,
        plant.summary,
        plant.tags.join(' '),
        plant.careItems.map((item) => `${item.label} ${item.value}`).join(' '),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [plants, query]);

  return (
    <Screen>
      <Header title="Plant Information" subtitle="JSON-powered plant care reference." />
      <SearchBar value={query} onChangeText={setQuery} placeholder="Search plant info" />

      {plants.length === 0 ? (
        <EmptyState
          icon={<BookOpen size={28} color={theme.colors.primary} />}
          title="Plant info is empty"
          description="Blank JSON files are ready. Add plant data later to populate this screen."
        />
      ) : filteredPlants.length === 0 ? (
        <EmptyState
          icon={<BookOpen size={28} color={theme.colors.primary} />}
          title="No plant found"
          description="Try another plant name, care term, or tag."
        />
      ) : (
        <View style={{ marginTop: theme.spacing.lg }}>
          {filteredPlants.map((plant) => (
            <PlantInfoCard key={plant.id} plant={plant} />
          ))}
        </View>
      )}
    </Screen>
  );
}
