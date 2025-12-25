import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import Screen from '../components/Screen';
import Card from '../components/Card';
import AppText from '../components/AppText';
import { theme } from '../theme';
import { sortingAlgorithms } from '../sorting/algorithms';

export default function SortingHomeScreen({ navigation }) {
  return (
    <Screen>
      <View style={styles.header}>
        <AppText weight="bold" style={styles.title}>
          Sorting Visualizer
        </AppText>
        <AppText muted>Bars view + Trace view for each algorithm</AppText>
      </View>

      <FlatList
        contentContainerStyle={styles.list}
        data={sortingAlgorithms}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            style={styles.card}
            onPress={() => navigation.navigate('Visualizer', { algorithmId: item.id })}
          >
            <AppText weight="semibold" style={styles.cardTitle}>
              {item.title}
            </AppText>
            <AppText muted>{item.subtitle}</AppText>
          </Card>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSize.xl,
    marginBottom: theme.spacing.xs,
  },
  list: {
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
  },
  card: {
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    marginBottom: theme.spacing.xs,
  },
});
