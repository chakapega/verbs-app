import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from './src/screens/HomeScreen';
import { ExerciseScreen } from './src/screens/ExerciseScreen';
import { ReferenceScreen } from './src/screens/ReferenceScreen';
import { AudioSettingsScreen } from './src/screens/AudioSettingsScreen';
import { AudioProvider } from './src/contexts/AudioContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <AudioProvider>
        <NavigationContainer>
          <Stack.Navigator 
            initialRouteName="Home"
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Exercise" component={ExerciseScreen} />
            <Stack.Screen name="Reference" component={ReferenceScreen} />
            <Stack.Screen name="AudioSettings" component={AudioSettingsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </AudioProvider>
    </>
  );
}
