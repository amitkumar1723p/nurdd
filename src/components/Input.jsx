// src/components/Input.js
import React from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import theme from '../styles/theme';

export default function Input({ label, error, ...props }) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput style={[styles.input, error && styles.inputError]} {...props} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { color: theme.colors.grayLight, marginBottom: 6 },
  input: {
    backgroundColor: theme.colors.card,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    color: theme.colors.text,
  },
  inputError: { borderWidth: 1, borderColor: theme.colors.error },
  error: { color: theme.colors.error, marginTop: 6, fontSize: 12 },
});
