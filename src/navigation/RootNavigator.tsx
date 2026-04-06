import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabNavigator from './BottomTabNavigator';
import AddTransactionScreen from '@screens/AddTransactionScreen';
import { useAppSelector } from '@store/store';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const isDarkMode = useAppSelector((state) => state.theme.isDarkMode);

  return (
    // @ts-ignore TypeScript 5.1+ and React 18/19 mismatch for children prop in React Navigation v6
    <NavigationContainer
      theme={{
        dark: isDarkMode,
        colors: {
          primary: '#6366F1',
          background: isDarkMode ? '#0F172A' : '#FFFFFF',
          card: isDarkMode ? '#1E293B' : '#FFFFFF',
          text: isDarkMode ? '#F8FAFC' : '#111827',
          border: isDarkMode ? '#334155' : '#E5E7EB',
          notification: '#EC4899',
        },
      }}
    >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'default',
        }}
      >
        <Stack.Group>
          <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        </Stack.Group>

        <Stack.Group
          screenOptions={{
            presentation: 'modal',
            animation: 'default',
          }}
        >
          <Stack.Screen
            name="AddTransaction"
            component={AddTransactionScreen}
            options={{
              title: 'Add Transaction',
            }}
          />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;