// src/screens/Auth/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useLoginMutation } from '../../store/apiSlice';
// import { useDispatch } from 'react-redux';
import { persistTokenAndSet } from '../../store/authSlice';
import theme from '../../styles/theme';

export default function LoginScreen() {
    const [email, setEmail] = useState('eve.holt@reqres.in'); // sample
    const [password, setPassword] = useState('cityslicka'); // sample
    const [login, { isLoading }] = useLoginMutation();
    // const dispatch = useDispatch();

    //   const handleLogin = async () => {
    //     if (!email || !password) {
    //       Alert.alert('Validation', 'Email and password are required');
    //       return;
    //     }
    //     try {
    //       const res = await login({ email, password }).unwrap();
    //       // res.token from reqres
    //       await dispatch(persistTokenAndSet(res.token));
    //       // navigation will auto-switch because AppNavigator reads token from store
    //     } catch (err) {
    //       console.warn('Login error', err);
    //       Alert.alert('Login failed', 'Invalid credentials or network error');
    //     }
    //   };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Nurdd</Text>
                <Text style={styles.subtitle}>The Future of Influence — Demo</Text>
            </View>

            <View style={styles.form}>
                <Input placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
                <Input placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
                <Button

                    // onPress={handleLogin}

                    style={{ marginTop: 16 }}>
                    {true ? 'Signing in...' : 'Sign In'}
                </Button>
            </View>

            <View style={{ flex: 1 }} />

            <Text style={styles.footer}>Demo app styled after Nurdd theme</Text>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: theme.colors.background,
    },
    header: { marginTop: 40, alignItems: 'center' },
    title: { color: '#fff', fontSize: 32, fontWeight: '900' },
    subtitle: { color: theme.colors.grayLight, marginTop: 6 },
    form: { marginTop: 40 },
    footer: { color: theme.colors.grayLight, textAlign: 'center', marginBottom: 36 },
});
