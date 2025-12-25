import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { theme } from '../theme';
import AppText from './AppText';

export default function SegmentedControl({ options, value, onChange }) {
  return (
    <View style={styles.container}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[styles.item, active ? styles.itemActive : null]}
          >
            <AppText
              weight="semibold"
              style={[styles.label, active ? styles.labelActive : null]}
            >
              {opt.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderColor: theme.colors.border,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
  },
  item: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
  },
  itemActive: {
    backgroundColor: theme.colors.primary,
  },
  label: {
    fontSize: theme.fontSize.sm,
  },
  labelActive: {
    color: theme.colors.primaryText,
  },
});
