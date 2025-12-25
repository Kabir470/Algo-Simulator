import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { theme } from '../theme';

import LearnHomeScreen from '../screens/LearnHomeScreen';
import LessonDetailScreen from '../screens/LessonDetailScreen';
import SortingHomeScreen from '../screens/SortingHomeScreen';
import SortingVisualizerScreen from '../screens/SortingVisualizerScreen';

const LearnStack = createNativeStackNavigator();
const VisualizeStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function LearnStackScreen() {
  return (
    <LearnStack.Navigator>
      <LearnStack.Screen
        name="LearnHome"
        component={LearnHomeScreen}
        options={{ title: 'Learn' }}
      />
      <LearnStack.Screen
        name="Lesson"
        component={LessonDetailScreen}
        options={{ title: 'Lesson' }}
      />
    </LearnStack.Navigator>
  );
}

function VisualizeStackScreen() {
  return (
    <VisualizeStack.Navigator>
      <VisualizeStack.Screen
        name="SortingHome"
        component={SortingHomeScreen}
        options={{ title: 'Visualize' }}
      />
      <VisualizeStack.Screen
        name="Visualizer"
        component={SortingVisualizerScreen}
        options={{ title: 'Visualizer' }}
      />
    </VisualizeStack.Navigator>
  );
}

export default function AppNavigator() {
  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: theme.colors.background,
      text: theme.colors.text,
      primary: theme.colors.primary,
      border: theme.colors.border,
      card: theme.colors.surface,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarLabelStyle: { fontSize: 12 },
        }}
      >
        <Tab.Screen name="Learn" component={LearnStackScreen} />
        <Tab.Screen name="Visualize" component={VisualizeStackScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
