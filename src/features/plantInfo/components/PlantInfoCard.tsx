import { AlertTriangle, Leaf } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { AppText, Badge, Card, Chip, Section } from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { PlantInfo } from '../data/plantInfoRepository';

type PlantInfoCardProps = {
  plant: PlantInfo;
};

export function PlantInfoCard({ plant }: PlantInfoCardProps) {
  const { theme } = useAppTheme();

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: theme.colors.primarySoft,
              borderRadius: theme.radius.pill,
            },
          ]}
        >
          <Leaf size={20} color={theme.colors.primary} />
        </View>
        <View style={styles.titleWrap}>
          <AppText variant="subtitle">{plant.name}</AppText>
          {plant.scientificName ? (
            <AppText variant="caption" muted style={{ marginTop: theme.spacing.xs }}>
              {plant.scientificName}
            </AppText>
          ) : null}
        </View>
      </View>

      {plant.summary ? (
        <AppText muted style={{ marginTop: theme.spacing.md }}>
          {plant.summary}
        </AppText>
      ) : null}

      {plant.tags.length > 0 ? (
        <View style={[styles.tags, { marginTop: theme.spacing.md }]}>
          {plant.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </View>
      ) : null}

      {plant.careItems.length > 0 ? (
        <Section title="Care">
          <View style={styles.careGrid}>
            {plant.careItems.map((item) => (
              <View
                key={item.label}
                style={[
                  styles.careItem,
                  {
                    backgroundColor: theme.colors.surfaceMuted,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.md,
                  },
                ]}
              >
                <AppText variant="caption" muted>
                  {item.label}
                </AppText>
                <AppText style={{ marginTop: theme.spacing.xs }}>{item.value}</AppText>
              </View>
            ))}
          </View>
        </Section>
      ) : null}

      {plant.notes.length > 0 ? (
        <Section title="Notes">
          <View style={styles.stack}>
            {plant.notes.map((note) => (
              <AppText key={note} muted>
                {note}
              </AppText>
            ))}
          </View>
        </Section>
      ) : null}

      {plant.commonProblems.length > 0 ? (
        <Section title="Common Problems" action={<Badge tone="warning">Watch</Badge>}>
          <View style={styles.stack}>
            {plant.commonProblems.map((problem) => (
              <View key={problem} style={styles.problemRow}>
                <AlertTriangle size={16} color={theme.colors.warning} />
                <AppText muted style={styles.problemText}>
                  {problem}
                </AppText>
              </View>
            ))}
          </View>
        </Section>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconWrap: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  titleWrap: {
    flex: 1,
    marginLeft: 12,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  careGrid: {
    gap: 10,
  },
  careItem: {
    borderWidth: 1,
    padding: 12,
  },
  stack: {
    gap: 8,
  },
  problemRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  problemText: {
    flex: 1,
    marginLeft: 8,
  },
});
