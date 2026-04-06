import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useColorScheme,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { VictoryPie, VictoryBar } from 'victory-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAnalytics } from '@hooks/useAnalytics';
import { useTransaction } from '@hooks/useTransaction';
import { CategorySpending } from '@/types';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '@styles/theme';
import { formatCurrency, formatPercentage } from '@utils/formatters';

const { width } = Dimensions.get('window');
const chartWidth = width - SPACING.lg * 2;

const AnalyticsScreen = () => {
  const isDark = useColorScheme() === 'dark';
  const colors = isDark ? COLORS.dark : COLORS.light;
  const { transactions } = useTransaction();
  const { totalIncome, totalExpense, balance, categoryBreakdown } =
    useAnalytics(transactions);

  const chartData = categoryBreakdown.map((item: CategorySpending, index: number) => ({
    x: index + 1,
    y: item.amount,
    label: item.category.name,
  }));

  const pieData = categoryBreakdown.map((item: CategorySpending) => ({
    x: item.category.name,
    y: item.amount,
    fill: item.category.color,
  }));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <Animated.View entering={FadeInDown} style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Analytics
          </Text>
        </Animated.View>

        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <Animated.View
            entering={FadeInDown.delay(100)}
            style={[
              styles.summaryCard,
              { backgroundColor: '#10B98120', borderColor: '#10B981' },
            ]}
          >
            <Text style={[styles.summaryLabel, { color: '#10B981' }]}>
              Total Income
            </Text>
            <Text style={[styles.summaryValue, { color: '#10B981' }]}>
              {formatCurrency(totalIncome)}
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(200)}
            style={[
              styles.summaryCard,
              { backgroundColor: '#EF444420', borderColor: '#EF4444' },
            ]}
          >
            <Text style={[styles.summaryLabel, { color: '#EF4444' }]}>
              Total Expense
            </Text>
            <Text style={[styles.summaryValue, { color: '#EF4444' }]}>
              {formatCurrency(totalExpense)}
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(300)}
            style={[
              styles.summaryCard,
              { backgroundColor: '#6366F120', borderColor: '#6366F1' },
            ]}
          >
            <Text style={[styles.summaryLabel, { color: '#6366F1' }]}>
              Net Balance
            </Text>
            <Text style={[styles.summaryValue, { color: '#6366F1' }]}>
              {formatCurrency(balance)}
            </Text>
          </Animated.View>
        </View>

        {/* Category Breakdown */}
        {categoryBreakdown.length > 0 && (
          <>
            <Animated.View entering={FadeInDown.delay(400)} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Category Breakdown
              </Text>

              {categoryBreakdown.map((item: CategorySpending, index: number) => (
                <Animated.View
                  // @ts-ignore: React 19 typings might omit key sometimes, IDE complains but tsc doesn't
                  key={item.category.id}
                  entering={FadeInDown.delay(400 + index * 50)}
                  style={styles.categoryRow}
                >
                  <View style={styles.categoryInfo}>
                    <View
                      style={[
                        styles.categoryDot,
                        { backgroundColor: item.category.color },
                      ]}
                    />
                    <Text style={[styles.categoryName, { color: colors.text }]}>
                      {item.category.name}
                    </Text>
                  </View>

                  <View style={styles.categoryStats}>
                    <Text style={[styles.categoryAmount, { color: colors.text }]}>
                      {formatCurrency(item.amount)}
                    </Text>
                    <Text style={[styles.categoryPercentage, { color: colors.textSecondary }]}>
                      {formatPercentage(item.percentage)}
                    </Text>
                  </View>
                </Animated.View>
              ))}
            </Animated.View>

            {/* Bar Chart */}
            {chartData.length > 0 && (
              <Animated.View entering={FadeInDown.delay(500)} style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Spending by Category
                </Text>

                <View style={styles.chartContainer}>
                  <VictoryBar
                    data={chartData}
                    width={chartWidth}
                    height={300}
                    domainPadding={{ x: 50 }}
                    colorScale={categoryBreakdown.map((item: CategorySpending) => item.category.color)}
                  />
                </View>
              </Animated.View>
            )}

            {/* Pie Chart */}
            {pieData.length > 0 && (
              <Animated.View entering={FadeInDown.delay(600)} style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Distribution
                </Text>

                <View style={styles.chartContainer}>
                  <VictoryPie
                    data={pieData}
                    width={chartWidth}
                    height={300}
                    innerRadius={60}
                  />
                </View>
              </Animated.View>
            )}
          </>
        )}

        {categoryBreakdown.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyStateText, { color: colors.textSecondary }]}>
              No spending data available yet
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
  summaryContainer: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },
  summaryCard: {
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 2,
    padding: SPACING.lg,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.sm,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: SPACING.md,
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  categoryName: {
    fontSize: FONT_SIZES.base,
    fontWeight: '500',
  },
  categoryStats: {
    alignItems: 'flex-end',
  },
  categoryAmount: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  categoryPercentage: {
    fontSize: FONT_SIZES.xs,
  },
  chartContainer: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  chart: {
    backgroundColor: 'transparent',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  emptyStateText: {
    fontSize: FONT_SIZES.base,
  },
});

export default AnalyticsScreen;