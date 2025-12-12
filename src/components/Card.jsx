// src/components/Card.js
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import theme from '../styles/theme';

export default function Card({ item, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={() => onPress(item)}>
            <Image source={require('../../assets/images/thumbnail.jpg')} style={styles.thumb} />
            <View style={styles.body}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.desc} numberOfLines={2}>{item.body}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: theme.colors.card,
        padding: 12,
        borderRadius: 14,
        marginVertical: 8,
        alignItems: 'center',
    },
    thumb: { width: 56, height: 56, borderRadius: 8, marginRight: 12 },
    body: { flex: 1 },
    title: { color: theme.colors.text, fontWeight: '700', marginBottom: 6 },
    desc: { color: theme.colors.grayLight, fontSize: 13 },
});
