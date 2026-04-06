import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useColorScheme,
  SafeAreaView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAppDispatch, useAppSelector } from '@store/store';
import { toggleDarkMode } from '@store/slices/themeSlice';
import { storageService } from '@services/storageService';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '@styles/theme';

const SettingsScreen = () => {
  const isDark = useColorScheme() === 'dark';
  const colors = isDark ? COLORS.dark : COLORS.light;
  const dispatch = useAppDispatch();
  const isDarkMode = useAppSelector((state) => state.theme.isDarkMode);

  const handleToggleDarkMode = async () => {
    dispatch(toggleDarkMode());
    await storageService.setTheme(!isDarkMode);
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to delete all transactions? This cannot be undone.',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: async () => {
            await storageService.clearAllData();
            Alert.alert('Success', 'All data has been cleared');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const settingsItems = [
    {
      id: '1',
      title: 'Dark Mode',
      icon: 'moon-outline',
      type: 'toggle',
      value: isDarkMode,
      onPress: handleToggleDarkMode,
    },
    {
      id: '2',
      title: 'About',
      icon: 'information-outline',
      type: 'action',
      onPress: () =>
        Alert.alert(
          'Finance Manager',
          'Version 1.0.0\n\nA premium expense tracking application with real-time analytics and intelligent budgeting.'
        ),
    },
    {
      id: '3',
      title: 'Clear All Data',
      icon: 'delete-outline',
      type: 'action',
      destructive: true,
      onPress: handleClearData,
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <Animated.View entering={FadeInDown} style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Settings
          </Text>
        </Animated.View>

        {/* Settings Items */}
        {settingsItems.map((item, index) => (
          <Animated.View
            // @ts-ignore - Reanimated types miss the key prop
            key={item.id}
            entering={FadeInDown.delay(100 * index)}
          >
            <TouchableOpacity
              style={[
                styles.settingItem,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
              onPress={item.onPress}
              disabled={item.type === 'toggle'}
            >
              <View style={styles.settingLeft}>
                <MaterialCommunityIcons
                  name={item.icon as any}
                  size={24}
                  color={item.destructive ? '#EF4444' : colors.text}
                />
                <Text
                  style={[
                    styles.settingTitle,
                    {
                      color: item.destructive ? '#EF4444' : colors.text,
                    },
                  ]}
                >
                  {item.title}
                </Text>
              </View>

              {item.type === 'toggle' ? (
                <Switch
                  value={item.value}
                  onValueChange={item.onPress}
                  trackColor={{ false: colors.border, true: '#10B98180' }}
                  thumbColor={item.value ? '#10B981' : colors.textSecondary}
                />
              ) : (
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={24}
                  color={colors.textSecondary}
                />
              )}
            </TouchableOpacity>
          </Animated.View>
        ))}

        {/* Footer Info */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Made with ❤️ by Deepansusingh
          </Text>
          <Text style={[styles.footerVersion, { color: colors.textSecondary }]}>
            Version 1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  settingTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
    gap: SPACING.sm,
  },
  footerText: {
    fontSize: FONT_SIZES.sm,
  },
  footerVersion: {
    fontSize: FONT_SIZES.xs,
  },
});

export default SettingsScreen;