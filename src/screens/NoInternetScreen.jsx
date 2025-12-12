import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const NoInternetScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>📡</Text>
            <Text style={styles.title}>No Internet Connection</Text>
            <Text style={styles.desc}>
                Please check your WiFi or mobile data and try again.
            </Text>
        </View>
    );
};

export default NoInternetScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    icon: {
        fontSize: 50,
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 8,
    },
    desc: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
    },
});
