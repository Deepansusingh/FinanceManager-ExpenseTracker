import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { Provider } from 'react-redux';
import { store, useAppDispatch } from '@store/store';
import { loadTransactions } from '@store/slices/transactionSlice';
import { loadCategories } from '@store/slices/categorySlice';
import { setDarkMode } from '@store/slices/themeSlice';
import { storageService } from '@services/storageService';
import RootNavigator from '@navigation/RootNavigator';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const AppContent = () => {
  const dispatch = useAppDispatch();
  const systemTheme = useColorScheme();

  useEffect(() => {
    const initializeApp = async () => {
      // Load theme preference
      const isDark = await storageService.getTheme();
      dispatch(setDarkMode(isDark || systemTheme === 'dark'));

      // Load data
      dispatch(loadTransactions());
      dispatch(loadCategories());
    };

    initializeApp();
  }, [dispatch, systemTheme]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="light" backgroundColor="#6366F1" />
      <RootNavigator />
    </GestureHandlerRootView>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;