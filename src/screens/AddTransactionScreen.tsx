import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  TextInput,
  Keyboard,
  SafeAreaView,
  Alert,
  Animated as RNAnimated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useAppDispatch, useAppSelector } from '@store/store';
import { saveTransaction } from '@store/slices/transactionSlice';
import { validateTransaction } from '@utils/validators';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '@styles/theme';

const AddTransactionScreen = ({ navigation }: any) => {
  const isDark = useColorScheme() === 'dark';
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.categories.items);

  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const filteredCategories = categories.filter((cat) => cat.type === type);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setDate(selectedDate);
    }
    setShowDatePicker(false);
  };

  const handleSubmit = async () => {
    Keyboard.dismiss();

    const validation = validateTransaction({
      amount: parseFloat(amount),
      category: selectedCategory.id,
      date,
      note,
    });

    if (!validation.isValid) {
      const newErrors: Record<string, string> = {};
      validation.errors.forEach((error) => {
        newErrors[error] = error;
      });
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await dispatch(
        saveTransaction({
          type,
          amount: parseFloat(amount),
          category: selectedCategory,
          date,
          note,
        })
      );

      Alert.alert('Success', 'Transaction added successfully', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to add transaction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={{ paddingBottom: insets.bottom + SPACING.lg }}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <MaterialCommunityIcons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Add Transaction
            </Text>
            <View style={{ width: 24 }} />
          </View>

          {/* ... existing sections ... */}
          {/* Note: I'm using the standard way to wrap the ScrollView */}
          {/* [REST OF FILE CONTENTS UNCHANGED] */}


        {/* Type Toggle */}
        <Animated.View entering={FadeInUp.delay(100)} style={styles.typeSection}>
          <View
            style={[
              styles.typeToggle,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {(['expense', 'income'] as const).map((t) => (
              <TouchableOpacity
                key={t}
                style={[
                  styles.typeButton,
                  type === t && [
                    styles.typeButtonActive,
                    {
                      backgroundColor: t === 'income' ? '#10B981' : '#EF4444',
                    },
                  ],
                ]}
                onPress={() => {
                  setType(t);
                  setSelectedCategory(
                    filteredCategories.find((c) => c.type === t) || categories[0]
                  );
                }}
              >
                <Text
                  style={[
                    styles.typeButtonText,
                    {
                      color: type === t ? '#FFFFFF' : colors.text,
                      fontWeight: type === t ? '600' : '500',
                    },
                  ]}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Amount Input */}
        <Animated.View entering={FadeInUp.delay(200)} style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Amount</Text>
          <View
            style={[
              styles.inputContainer,
              {
                backgroundColor: colors.surface,
                borderColor: errors['Invalid amount']
                  ? '#EF4444'
                  : colors.border,
              },
            ]}
          >
            <Text style={[styles.currencySymbol, { color: colors.textSecondary }]}>
              $
            </Text>
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="0.00"
              placeholderTextColor={colors.textSecondary}
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
          </View>
          {errors['Invalid amount'] && (
            <Text style={styles.errorText}>{errors['Invalid amount']}</Text>
          )}
        </Animated.View>

        {/* Category Selection */}
        <Animated.View entering={FadeInUp.delay(300)} style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Category</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {filteredCategories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryButton,
                  selectedCategory.id === cat.id && [
                    styles.categoryButtonActive,
                    { borderColor: cat.color },
                  ],
                  { borderColor: colors.border },
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <View
                  style={[
                    styles.categoryIconContainer,
                    { backgroundColor: `${cat.color}20` },
                  ]}
                >
                  <Text style={styles.categoryIcon}>{cat.icon}</Text>
                </View>
                <Text
                  style={[
                    styles.categoryName,
                    {
                      color:
                        selectedCategory.id === cat.id
                          ? colors.text
                          : colors.textSecondary,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Date Selection */}
        <Animated.View entering={FadeInUp.delay(400)} style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Date</Text>
          <TouchableOpacity
            style={[
              styles.inputContainer,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
            onPress={() => setShowDatePicker(true)}
          >
            <MaterialCommunityIcons
              name="calendar"
              size={20}
              color={colors.textSecondary}
            />
            <Text style={[styles.dateText, { color: colors.text }]}>
              {date.toLocaleDateString()}
            </Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="spinner"
              onChange={handleDateChange}
            />
          )}
        </Animated.View>

        {/* Note Input */}
        <Animated.View entering={FadeInUp.delay(500)} style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>Note (Optional)</Text>
          <View
            style={[
              styles.noteInputContainer,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <TextInput
              style={[styles.noteInput, { color: colors.text }]}
              placeholder="Add a note..."
              placeholderTextColor={colors.textSecondary}
              multiline
              numberOfLines={3}
              value={note}
              onChangeText={setNote}
            />
          </View>
          <Text style={[styles.noteCount, { color: colors.textSecondary }]}>
            {note.length}/500
          </Text>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View entering={FadeInUp.delay(600)} style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.cancelButton,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
            onPress={() => navigation.goBack()}
          >
            <Text style={[styles.cancelButtonText, { color: colors.text }]}>
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.submitButton,
              {
                backgroundColor:
                  type === 'income' ? '#10B981' : '#EF4444',
                opacity: loading ? 0.6 : 1,
              },
            ]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? 'Adding...' : 'Add Transaction'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    paddingVertical: SPACING.lg,
  },
  headerTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
  },
  typeSection: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  typeToggle: {
    flexDirection: 'row',
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.sm,
    gap: SPACING.sm,
  },
  typeButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  typeButtonActive: {},
  typeButtonText: {
    fontSize: FONT_SIZES.base,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    height: 50,
    gap: SPACING.md,
  },
  input: {
    flex: 1,
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
  },
  currencySymbol: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '500',
    marginLeft: SPACING.sm,
  },
  categoryScroll: {
    gap: SPACING.md,
    paddingRight: SPACING.lg,
  },
  categoryButton: {
    width: 90,
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    gap: SPACING.sm,
  },
  categoryButtonActive: {
    borderWidth: 3,
  },
  categoryIconContainer: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: FONT_SIZES.xxl,
  },
  categoryName: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '500',
    textAlign: 'center',
  },
  noteInputContainer: {
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  noteInput: {
    fontSize: FONT_SIZES.base,
  },
  noteCount: {
    fontSize: FONT_SIZES.xs,
    marginTop: SPACING.sm,
    textAlign: 'right',
  },
  errorText: {
    color: '#EF4444',
    fontSize: FONT_SIZES.xs,
    marginTop: SPACING.sm,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    borderWidth: 1,
  },
  cancelButtonText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
  },
  submitButton: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
  },
});

export default AddTransactionScreen;