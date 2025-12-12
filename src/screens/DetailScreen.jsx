// src/screens/DetailScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFetchPostByIdQuery } from '../store/apiSlice';
import Button from '../components/Button';
import theme from '../styles/theme';

export default function DetailScreen({ route, navigation }) {
    const { id } = route.params;
    const { data: post, isLoading, error } = useFetchPostByIdQuery(id);
    const [favorite, setFavorite] = useState(false);

    if (isLoading)
        return (
            <SafeAreaView style={styles.safe}>
                <ActivityIndicator style={{ flex: 1 }} color={theme.colors.primary} />
            </SafeAreaView>
        );

    if (error)
        return (
            <SafeAreaView style={styles.safe}>
                <View style={styles.center}>
                    <Text style={{ color: theme.colors.error }}>Failed to load post</Text>
                </View>
            </SafeAreaView>
        );

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>

                {/* 🖼 STATIC IMAGE (same as Card image) */}
                <Image
                    source={require('../../assets/images/thumbnail.jpg')}  // <-- same image from card
                    style={styles.image}
                />

                <Text style={styles.title}>{post.title}</Text>
                <Text style={styles.body}>{post.body}</Text>

                <View style={{ marginTop: 24 }}>
                    <Button onPress={() => setFavorite((s) => !s)} style={{ marginBottom: 12 }}>
                        {favorite ? '★ Favorited' : '☆ Add to favorites'}
                    </Button>

                    <Button
                        onPress={() => navigation.navigate('CreateEdit', { post })}
                        style={{ backgroundColor: theme.colors.secondary }}
                    >
                        Edit Post
                    </Button>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: theme.colors.background,
    },
    image: {
        width: '100%',
        height: 180,
        borderRadius: 12,
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: '#fff',
    },
    body: {
        marginTop: 12,
        color: theme.colors.grayLight,
        lineHeight: 20,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
