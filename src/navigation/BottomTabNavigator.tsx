import React from 'react';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, useColorScheme, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import HomeScreen from '@screens/HomeScreen';
import TransactionsScreen from '@screens/TransactionsScreen';
import AnalyticsScreen from '@screens/AnalyticsScreen';
import SettingsScreen from '@screens/SettingsScreen';
import { COLORS, SPACING } from '@styles/theme';

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const isDark = useColorScheme() === 'dark';
  const colors = isDark ? COLORS.dark : COLORS.light;

  return (
    <View style={[styles.tabBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const getIcon = (name: string, focused: boolean) => {
          const iconColor = focused ? '#6366F1' : colors.textSecondary;
          const iconSize = 24;

          switch (name) {
            case 'Home':
              return <Ionicons name={focused ? 'home' : 'home-outline'} size={iconSize} color={iconColor} />;
            case 'Transactions':
              return <MaterialCommunityIcons name={focused ? 'history' : 'history'} size={iconSize} color={iconColor} />;
            case 'Analytics':
              return <MaterialCommunityIcons name={focused ? 'chart-pie' : 'chart-pie'} size={iconSize} color={iconColor} />;
            case 'Settings':
              return <Ionicons name={focused ? 'settings' : 'settings-outline'} size={iconSize} color={iconColor} />;
            default:
              return null;
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            style={[
              styles.tabItem,
              isFocused ? styles.tabItemFocused : undefined,
              isFocused ? { backgroundColor: '#6366F120' } : undefined,
            ]}
          >
            {getIcon(route.name, isFocused)}
            <Text
              style={[
                styles.tabLabel,
                {
                  color: isFocused ? '#6366F1' : colors.textSecondary,
                  marginTop: SPACING.xs,
                },
              ]}
            >
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props: BottomTabBarProps) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#6366F1',
        tabBarInactiveTintColor: '#9CA3AF',
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Transactions" component={TransactionsScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    paddingBottom: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: 12,
    marginHorizontal: SPACING.xs,
  },
  tabItemFocused: {
    backgroundColor: 'transparent',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
});

export default BottomTabNavigator;