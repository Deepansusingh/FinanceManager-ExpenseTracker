import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useColorScheme,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import TransactionItem from '@components/TransactionItem';
import { useTransaction } from '@hooks/useTransaction';
import { useAppDispatch } from '@store/store';
import { deleteTransaction } from '@store/slices/transactionSlice';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '@styles/theme';
import { groupBy } from 'lodash';
import { formatDate } from '@utils/formatters';

const TransactionsScreen = ({ navigation }: any) => {
  const isDark = useColorScheme() === 'dark';
  const colors = isDark ? COLORS.dark : COLORS.light;
  const { transactions } = useTransaction();
  const dispatch = useAppDispatch();
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions =
    filterType === 'all'
      ? transactions
      : transactions.filter((t) => t.type === filterType);

  const groupedByDate = groupBy(filteredTransactions, (t) =>
    formatDate(new Date(t.date), 'MMMM dd, yyyy')
  );

  const sortedDates = Object.keys(groupedByDate).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  const handleDelete = (id: string) => {
    dispatch(deleteTransaction(id));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <Animated.View entering={FadeInDown} style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Transactions</Text>

        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: '#6366F1' }]}
          onPress={() => navigation.navigate('AddTransaction')}
        >
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>

      {/* Filter Buttons */}
      <Animated.View entering={FadeInDown.delay(100)} style={styles.filterContainer}>
        {(['all', 'income', 'expense'] as const).map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.filterButton,
              filterType === type && [
                styles.filterButtonActive,
                {
                  backgroundColor:
                    type === 'income'
                      ? '#10B98120'
                      : type === 'expense'
                        ? '#EF444420'
                        : '#6366F120',
                },
              ],
              {
                borderColor:
                  filterType === type
                    ? type === 'income'
                      ? '#10B981'
                      : type === 'expense'
                        ? '#EF4444'
                        : '#6366F1'
                    : colors.border,
              },
            ]}
            onPress={() => setFilterType(type)}
          >
            <Text
              style={[
                styles.filterButtonText,
                {
                  color:
                    filterType === type
                      ? type === 'income'
                        ? '#10B981'
                        : type === 'expense'
                          ? '#EF4444'
                          : '#6366F1'
                      : colors.textSecondary,
                  fontWeight: filterType === type ? '600' : '500',
                },
              ]}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </Animated.View>

      {/* Transactions List */}
      <ScrollView style={styles.listContainer}>
        {sortedDates.length > 0 ? (
          sortedDates.map((date) => (
            // @ts-ignore - React Native types incorrectly miss the key prop sometimes
            <View key={date}>
              <Text style={[styles.dateHeader, { color: colors.textSecondary }]}>
                {date}
              </Text>

              {groupedByDate[date].map((transaction, index) => (
                <TransactionItem
                  key={transaction.id}
                  transaction={transaction}
                  onDelete={handleDelete}
                  isDark={isDark}
                  index={index}
                />
              ))}
            </View>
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
              No transactions found
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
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
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },
  filterButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  filterButtonActive: {},
  filterButtonText: {
    fontSize: FONT_SIZES.sm,
  },
  listContainer: {
    flex: 1,
    paddingVertical: SPACING.md,
  },
  dateHeader: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    marginTop: SPACING.lg,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
    gap: SPACING.md,
  },
  emptyStateText: {
    fontSize: FONT_SIZES.base,
  },
});

export default TransactionsScreen;