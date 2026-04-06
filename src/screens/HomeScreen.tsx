import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import BalanceCard from '@components/BalanceCard';
import TransactionItem from '@components/TransactionItem';
import { useAnalytics } from '@hooks/useAnalytics';
import { useTransaction } from '@hooks/useTransaction';
import { useAppDispatch, useAppSelector } from '@store/store';
import { deleteTransaction } from '@store/slices/transactionSlice';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '@styles/theme';
import { Transaction } from '../types';

const HomeScreen = ({ navigation }: any) => {
  const isDark = useColorScheme() === 'dark';
  const colors = isDark ? COLORS.dark : COLORS.light;
  const { transactions, removeTransaction } = useTransaction();
  const { totalIncome, totalExpense, balance, currentMonthTransactions } =
    useAnalytics(transactions);
  const [refreshing, setRefreshing] = React.useState(false);
  const dispatch = useAppDispatch();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const recentTransactions = currentMonthTransactions.slice(0, 5);

  const handleDelete = (id: string) => {
    dispatch(deleteTransaction(id));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.text}
          />
        }
      >
        {/* Header */}
        <Animated.View entering={FadeInDown} style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              Welcome back
            </Text>
            <Text style={[styles.title, { color: colors.text }]}>
              Your Finance
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: '#6366F1' }]}
            onPress={() => navigation.navigate('AddTransaction')}
          >
            <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </Animated.View>

        {/* Balance Card */}
        <BalanceCard
          balance={balance}
          income={totalIncome}
          expense={totalExpense}
          isDark={isDark}
        />

        {/* Recent Transactions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recent Transactions
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Transactions')}
            >
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>

          {recentTransactions.length > 0 ? (
            recentTransactions.map((transaction: Transaction, index: number) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
                onDelete={handleDelete}
                isDark={isDark}
                index={index}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons
                name="inbox-outline"
                size={48}
                color={colors.textSecondary}
              />
              <Text
                style={[
                  styles.emptyStateText,
                  { color: colors.textSecondary },
                ]}
              >
                No transactions yet
              </Text>
              <TouchableOpacity
                style={[styles.emptyStateButton, { backgroundColor: '#6366F1' }]}
                onPress={() => navigation.navigate('AddTransaction')}
              >
                <Text style={styles.emptyStateButtonText}>
                  Add your first transaction
                </Text>
              </TouchableOpacity>
            </View>
          )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  greeting: {
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  section: {
    marginVertical: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
  },
  seeAll: {
    fontSize: FONT_SIZES.sm,
    color: '#6366F1',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: SPACING.md,
  },
  emptyStateText: {
    fontSize: FONT_SIZES.base,
  },
  emptyStateButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    marginTop: SPACING.md,
  },
  emptyStateButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: FONT_SIZES.base,
  },
});

export default HomeScreen;