    // src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'nurdd_token';
const POSTS_CACHE_KEY = 'nurdd_posts_cache';

export const saveToken = async (token) => {
    try {
        await AsyncStorage.setItem(TOKEN_KEY, token);
    } catch (e) {
        console.warn('Failed to save token', e);
    }
};

export const getToken = async () => {
    try {
        return await AsyncStorage.getItem(TOKEN_KEY);
    } catch (e) {
        console.warn('Failed to get token', e);
        return null;
    }
};

export const removeToken = async () => {
    try {
        await AsyncStorage.removeItem(TOKEN_KEY);
    } catch (e) {
        console.warn('Failed to remove token', e);
    }
};

export const savePostsCache = async (posts) => {
    try {
        await AsyncStorage.setItem(POSTS_CACHE_KEY, JSON.stringify(posts));
    } catch (e) {
        console.warn('Failed to save posts cache', e);
    }
};

export const loadPostsCache = async () => {
    try {
        const json = await AsyncStorage.getItem(POSTS_CACHE_KEY);
        return json ? JSON.parse(json) : null;
    } catch (e) {
        console.warn('Failed to load posts cache', e);
        return null;
    }
};
