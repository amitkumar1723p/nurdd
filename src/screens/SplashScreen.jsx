import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import theme from "../styles/theme";

export default function SplashScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to Nurdd Assignment</Text>
            <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 20 }} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.background,
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: "800",
        color: "#fff",
        textAlign: "center",
    },
});
