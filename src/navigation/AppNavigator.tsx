import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation'; // Import the new type

import HomeScreen from '../pages/HomePage';
import LevelsScreen from '../pages/LevelsScreen';
import LessonsScreen from '../pages/LessonsScreen';
import ActivitiesScreen from '../pages/ActivitiesScreen';
import ActivityPlayerScreen from '../pages/ActivityPlayerScreen';

// Import your screens


const Stack = createNativeStackNavigator<RootStackParamList>(); // Apply the type here

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Levels" component={LevelsScreen} options={{ title: 'Levels',headerShown: false }}/>
        <Stack.Screen name="Lessons" component={LessonsScreen} options={{ title: 'Lessons',headerShown: false }} />
        <Stack.Screen name="Activities" component={ActivitiesScreen} options={{ title: 'Activities',headerShown: false }} />
        <Stack.Screen name="ActivityPlayer" component={ActivityPlayerScreen} options={{ title: 'Activity',headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;