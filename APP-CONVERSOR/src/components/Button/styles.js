import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors'

export const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.inputBackground,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: colors.text,
        fontWeight: '600',
        fontSize: 16,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonPrimary: {
        backgroundColor: colors.primary,
    },
    buttonSecondary: {
        backgroundColor: colors.secondary,
    },
    buttonDisabled: {
        backgroundColor: colors.disabled,
        opacity: 0.7,
    },
});