// src/navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/Auth/LoginScreen';
import HomeScreen from '../screens/Home/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import CreateEditScreen from '../screens/CreateEditScreen';
import SplashScreen from '../screens/SplashScreen';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { TouchableOpacity, Text } from 'react-native';
import theme from '../styles/theme';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const token = useSelector((state) => state.auth.token);
    const loading = useSelector((state) => state.auth.loading);
    const dispatch = useDispatch();

    // GLOBAL logout button component
    const LogoutButton = () => (
        <TouchableOpacity
            onPress={() => dispatch(logout())}
            style={{
                paddingHorizontal: 12,
                paddingVertical: 6,
                backgroundColor: 'red',
                borderRadius: 6,
                marginRight: 10,
            }}
        >
            <Text style={{ color: '#fff', fontWeight: '700' }}>Logout</Text>
        </TouchableOpacity>
    );

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>

                {/* SPLASH SCREEN */}
                {loading ? (
                    <Stack.Screen name="Splash" component={SplashScreen} />

                ) : !token ? (
                    // AUTH SCREEN
                    <Stack.Screen name="Login" component={LoginScreen} />

                ) : (
                    // APP SCREENS WITH GLOBAL LOGOUT BUTTON
                    <>
                        <Stack.Screen
                            name="Home"
                            component={HomeScreen}
                            options={{
                                headerShown: true,
                                headerRight: () => <LogoutButton />,
                                title: "Home",
                                headerStyle: { backgroundColor: theme.colors.background },
                                headerTintColor: "#fff",
                            }}
                        />

                        <Stack.Screen
                            name="Detail"
                            component={DetailScreen}
                            options={{
                                headerShown: true,
                                headerRight: () => <LogoutButton />,
                                title: "Detail",
                                headerStyle: { backgroundColor: theme.colors.background },
                                headerTintColor: "#fff",
                            }}
                        />

                        <Stack.Screen
                            name="CreateEdit"
                            component={CreateEditScreen}
                            options={{
                                headerShown: true,
                                headerRight: () => <LogoutButton />,
                                title: "Create / Edit",
                                headerStyle: { backgroundColor: theme.colors.background },
                                headerTintColor: "#fff",
                            }}
                        />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
        