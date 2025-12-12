import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/Auth/LoginScreen';
import HomeScreen from '../screens/Home/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import CreateEditScreen from '../screens/CreateEditScreen';

const Stack = createNativeStackNavigator();
export default function AppNavigator() {

    return (

        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                }}
            >


                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Detail" component={DetailScreen} />
                <Stack.Screen name="CreateEdit" component={CreateEditScreen} />


            </Stack.Navigator>
        </NavigationContainer>
    )

}


