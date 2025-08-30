import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import GalleryScreen from './src/screens/GalleryScreen';
import PhotoDetailScreen from './src/screens/PhotoDetailScreen';
import { theme } from './src/theme';

const Stack = createNativeStackNavigator();

const navTheme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        background: theme.colors.bg,
        text: theme.colors.text,
        card: theme.colors.card,
        border: theme.colors.border,
        primary: theme.colors.primary,
    },
};

export default function App() {
    return (
        <NavigationContainer theme={navTheme}>
            <StatusBar style="light" />
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: theme.colors.header },
                    headerTintColor: theme.colors.headerText,
                    headerTitleStyle: { fontWeight: '900', letterSpacing: 0.3 },
                    contentStyle: { backgroundColor: theme.colors.bg },
                }}
            >
                <Stack.Screen
                    name="Gallery"
                    component={GalleryScreen}
                    options={{ title: 'NASA · Curiosity (2015-06-03)' }}
                />
                <Stack.Screen
                    name="PhotoDetail"
                    component={PhotoDetailScreen}
                    options={{ title: 'Detalle de Foto' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}