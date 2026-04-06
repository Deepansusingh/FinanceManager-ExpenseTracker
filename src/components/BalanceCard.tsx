import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { COLORS, SPACING, FONT_SIZES } from '@styles/theme';
import { formatCurrency } from '@utils/formatters';

interface BalanceCardProps {
  balance: number;
  income: number;
  expense: number;
  isDark: boolean;
}

const { width } = Dimensions.get('window');

const BalanceCard: React.FC<BalanceCardProps> = ({ balance, income, expense, isDark }) => {
  const colors = isDark ? COLORS.dark : COLORS.light;

  return (
    <Animated.View entering={FadeInDown.duration(500)} style={styles.container}>
      <LinearGradient
        colors={['#6366F1', '#818CF8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Text style={styles.label}>Total Balance</Text>
          <Text style={styles.balance}>{formatCurrency(balance)}</Text>

          <View style={styles.footer}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Income</Text>
              <Text style={[styles.statValue, { color: '#10B981' }]}>
                {formatCurrency(income)}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.stat}>
              <Text style={styles.statLabel}>Expense</Text>
              <Text style={[styles.statValue, { color: '#EF4444' }]}>
                {formatCurrency(expense)}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    marginVertical: SPACING.lg,
  },
  gradient: {
    borderRadius: 20,
    padding: SPACING.lg,
    elevation: 5,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  content: {
    gap: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  balance: {
    fontSize: FONT_SIZES.xxxl,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.lg,
    paddingTop: SPACING.lg,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    borderTopWidth: 1,
  },
  stat: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: FONT_SIZES.xs,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: SPACING.sm,
  },
  statValue: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
});

export default BalanceCard;