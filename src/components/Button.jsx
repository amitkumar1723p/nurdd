// src/components/Button.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import theme from '../styles/theme';

export default function Button({ children, onPress, style, ...props }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, style]} {...props}>
      <Text style={styles.txt}>{children}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  txt: {
    color: '#fff',
    fontWeight: '600',
  },
});
