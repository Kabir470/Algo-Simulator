import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Screen from '../components/Screen';
import AppText from '../components/AppText';
import Card from '../components/Card';
import { theme } from '../theme';
import { cLessons } from '../data/cLessons';

export default function LessonDetailScreen({ route }) {
  const { lessonId } = route.params;

  const lesson = useMemo(
    () => cLessons.find((l) => l.id === lessonId),
    [lessonId]
  );

  if (!lesson) {
    return (
      <Screen style={styles.center}>
        <AppText>Lesson not found.</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText weight="bold" style={styles.title}>
          {lesson.title}
        </AppText>
        <AppText muted style={styles.subtitle}>
          {lesson.subtitle}
        </AppText>

        {lesson.content.map((block, idx) => {
          if (block.type === 'code') {
            return (
              <Card key={`${lesson.id}-${idx}`} style={styles.codeCard}>
                <AppText style={styles.code}>{block.text}</AppText>
              </Card>
            );
          }

          return (
            <View key={`${lesson.id}-${idx}`} style={styles.paragraphWrap}>
              <AppText style={styles.paragraph}>{block.text}</AppText>
            </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: theme.spacing.xl,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  title: {
    fontSize: theme.fontSize.xl,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    marginBottom: theme.spacing.lg,
  },
  paragraphWrap: {
    marginBottom: theme.spacing.md,
  },
  paragraph: {
    lineHeight: 22,
  },
  codeCard: {
    marginBottom: theme.spacing.md,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: theme.fontSize.sm,
    lineHeight: 18,
  },
});
