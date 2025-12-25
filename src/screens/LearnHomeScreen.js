import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import Screen from '../components/Screen';
import Card from '../components/Card';
import AppText from '../components/AppText';
import { theme } from '../theme';
import { cLessons } from '../data/cLessons';

export default function LearnHomeScreen({ navigation }) {
  return (
    <Screen>
      <View style={styles.header}>
        <AppText weight="bold" style={styles.title}>
          Learn C
        </AppText>
        <AppText muted>Basics for programming learners</AppText>
      </View>

      <FlatList
        contentContainerStyle={styles.list}
        data={cLessons}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            style={styles.card}
            onPress={() => navigation.navigate('Lesson', { lessonId: item.id })}
          >
            <AppText weight="semibold" style={styles.cardTitle} numberOfLines={1}>
              {item.title}
            </AppText>
            <AppText muted numberOfLines={2}>
              {item.subtitle}
            </AppText>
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
