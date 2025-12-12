import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useFetchPostsQuery } from '../../store/apiSlice';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { savePostsCache, loadPostsCache } from '../../utils/storage';
import theme from '../../styles/theme';
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen({ navigation }) {

    const { data: posts, error, isLoading, refetch } = useFetchPostsQuery();

    const [isRefreshing, setIsRefreshing] = useState(false);

    // ⭐ NEW — offline posts state
    const [offlinePosts, setOfflinePosts] = useState(null);

    // ⭐ NEW — load cached posts when error occurs
    useEffect(() => {
        if (error) {
            (async () => {
                const cached = await loadPostsCache();
                if (cached) {
                    setOfflinePosts(cached);
                    Alert.alert("Offline Mode", "Showing cached posts because you're offline.");
                }
            })();
        }
    }, [error]);

    // Save fresh posts to cache
    useEffect(() => {
        if (posts) {
            savePostsCache(posts);
        }
    }, [posts]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await refetch();
        setIsRefreshing(false);
    };

    const handleOpen = (item) => {
        navigation.navigate('Detail', { id: item._id });
    };

    const renderItem = ({ item }) => <Card item={item} onPress={handleOpen} />;

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.screen}>

                {/* HEADER */}
                <View style={styles.headerRow}>
                    <Text style={styles.header}>Posts</Text>

                    <View style={{ flexDirection: 'row', gap: 8 }}>
                        <Button onPress={() => navigation.navigate('CreateEdit')}>
                            Create
                        </Button>

                        <Button
                            onPress={handleRefresh}
                            style={{ backgroundColor: theme.colors.secondary }}
                        >
                            {isRefreshing ? "Refreshing..." : "Refresh"}
                        </Button>
                    </View>
                </View>

                {/* INITIAL LOADING */}
                {isLoading && !offlinePosts ? (
                    <ActivityIndicator
                        size="large"
                        color={theme.colors.primary}
                        style={{ marginTop: 30 }}
                    />
                ) : (
                    <>
                        {/* REFRESH INDICATOR */}
                        {isRefreshing && (
                            <ActivityIndicator
                                size="small"
                                color={theme.colors.primary}
                                style={{ marginVertical: 10 }}
                            />
                        )}

                        <FlatList
                            data={offlinePosts ?? posts}   // ⭐ NEW — offline fallback
                            renderItem={renderItem}
                            keyExtractor={(i) => String(i._id)}
                            contentContainerStyle={{ paddingVertical: 12 }}
                        />
                    </>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    screen: {
        flex: 1,
        padding: 16,
        backgroundColor: theme.colors.background,
    },
    header: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '800',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    center: {
        alignItems: 'center',
        marginTop: 24,
    },
    err: {
        color: theme.colors.error,
        marginBottom: 12,
    },
});
