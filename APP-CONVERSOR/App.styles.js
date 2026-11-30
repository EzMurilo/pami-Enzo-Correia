import { StyleSheet } from 'react-native';
import { colors } from './src/styles/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 52,
    paddingBottom: 28,
  },
  header: {
    marginBottom: 22,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  converterCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 4,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 8,
  },
  currencyList: {
    width: 250,
    alignSelf: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 8,
  },
  currencyChip: {
    minWidth: 46,
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 8,
    marginHorizontal: 2,
    marginBottom: 5,
  },
  currencyChipText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  selectedSourceChip: {
    backgroundColor: colors.primary,
  },
  selectedTargetChip: {
    backgroundColor: colors.secondary,
  },
  selectedCurrencyText: {
    color: colors.text,
  },
  amountLabel: {
    marginTop: 2,
  },
  amountInput: {
    color: colors.text,
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    fontSize: 18,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 7,
  },
  swapButton: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    paddingVertical: 9,
    marginBottom: 16,
  },
  swapButtonText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  resultCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    marginTop: 8,
  },
  resultLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    marginBottom: 5,
  },
  resultAmount: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 8,
  },
  rateText: {
    color: colors.textSecondary,
    fontSize: 11,
  },
  errorText: {
    color: '#fca5a5',
    fontSize: 13,
    textAlign: 'center',
    marginVertical: 8,
  },
});
