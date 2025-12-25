import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { theme } from '../theme';

export default function AppText({ children, style, muted, weight, numberOfLines }) {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.text,
        muted ? styles.muted : null,
        weight === 'semibold' ? styles.semibold : null,
        weight === 'bold' ? styles.bold : null,
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
  },
  muted: {
    color: theme.colors.mutedText,
  },
  semibold: {
    fontWeight: '600',
  },
  bold: {
    fontWeight: '700',
  },
});
