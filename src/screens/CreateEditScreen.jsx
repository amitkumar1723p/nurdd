// src/screens/CreateEditScreen.js
import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../components/Input';
import Button from '../components/Button';
import { useCreatePostMutation, useUpdatePostMutation } from '../store/apiSlice';
import theme from '../styles/theme';

export default function CreateEditScreen({ route, navigation }) {

    const existing = route.params?.post;
    const [title, setTitle] = useState(existing?.title ?? '');
    const [body, setBody] = useState(existing?.body ?? '');

    const [createPost, { isLoading: creating }] = useCreatePostMutation();
    const [updatePost, { isLoading: updating }] = useUpdatePostMutation();

    const handleSubmit = async () => {
        if (!title.trim() || !body.trim()) {
            Alert.alert('Validation', 'Title and body are required');
            return;
        }

        try {
            if (existing) {
                await updatePost({ id: existing._id, title, body }).unwrap();
                Alert.alert('Success', 'Post updated');
            } else {
                const res = await createPost({ title, body }).unwrap();
                Alert.alert('Success', 'Post created (id ' + res._id + ')');
            }
            navigation.goBack();
        } catch (err) {
            console.warn(err);
            Alert.alert('Error', 'Operation failed');
        }
    };

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>

                <Input
                    label="Title"
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Post title"
                    placeholderTextColor="#ccc" // 🤍 WHITE-ish placeholder
                />

                <Input
                    label="Body"
                    value={body}
                    onChangeText={setBody}
                    placeholder="Write something..."
                    multiline
                    numberOfLines={4}
                    placeholderTextColor="#ccc" // 🤍 WHITE-ish placeholder
                />

                <Button onPress={handleSubmit} style={{ marginTop: 16 }}>
                    {existing
                        ? updating ? 'Updating...' : 'Update'
                        : creating ? 'Creating...' : 'Create'
                    }
                </Button>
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
});
