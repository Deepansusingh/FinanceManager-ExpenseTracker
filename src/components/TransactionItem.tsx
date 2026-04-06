import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Transaction } from '@/types';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '@styles/theme';
import { formatCurrency, formatDateRelative } from '@utils/formatters';

interface TransactionItemProps {
  key?: React.Key;
  transaction: Transaction;
  onDelete?: (id: string) => void;
  isDark: boolean;
  index: number;
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onDelete,
  isDark,
  index,
}) => {
  const colors = isDark ? COLORS.dark : COLORS.light;

  const handleDelete = () => {
    Alert.alert('Delete Transaction', 'Are you sure you want to delete this transaction?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Delete',
        onPress: () => onDelete?.(transaction.id),
        style: 'destructive',
      },
    ]);
  };

  return (
    <Animated.View entering={FadeInRight.delay(index * 50)}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.container,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
        onLongPress={handleDelete}
      >
        <View style={styles.left}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${transaction.category.color}20` },
            ]}
          >
            <Text style={styles.icon}>{transaction.category.icon}</Text>
          </View>

          <View style={styles.info}>
            <Text
              style={[styles.category, { color: colors.text }]}
              numberOfLines={1}
            >
              {transaction.category.name}
            </Text>
            <Text style={[styles.date, { color: colors.textSecondary }]}>
              {formatDateRelative(new Date(transaction.date))}
            </Text>
          </View>
        </View>

        <View style={styles.right}>
          <Text
            style={[
              styles.amount,
              {
                color:
                  transaction.type === 'income'
                    ? '#10B981'
                    : '#EF4444',
              },
            ]}
          >
            {transaction.type === 'income' ? '+' : '-'}
            {formatCurrency(transaction.amount)}
          </Text>
          {transaction.note && (
            <Text
              style={[styles.note, { color: colors.textSecondary }]}
              numberOfLines={1}
            >
              {transaction.note}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: SPACING.md,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: FONT_SIZES.xxl,
  },
  info: {
    flex: 1,
  },
  category: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  date: {
    fontSize: FONT_SIZES.xs,
  },
  right: {
    alignItems: 'flex-end',
    gap: SPACING.xs,
  },
  amount: {
    fontSize: FONT_SIZES.base,
    fontWeight: 'bold',
  },
  note: {
    fontSize: FONT_SIZES.xs,
    maxWidth: 120,
  },
});

export default TransactionItem;