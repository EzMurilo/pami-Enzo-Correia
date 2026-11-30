import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

export function Button({
    title = 'clique aqui',
    variant = "primary",
    onPress,
    disabled = false,
    loading = false,
}) {
    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            accessibilityRole="button"
            accessibilityState={{ disabled: disabled || loading, busy: loading }}
            style={[
                styles.button,
                variant === 'primary' ? styles.buttonPrimary : styles.buttonSecondary,
                (disabled || loading) && styles.buttonDisabled,
            ]}
        >
            <View style={styles.buttonContent}>
                {loading ? (
                    <ActivityIndicator
                        size="small"
                        color={styles.buttonText.color}
                    />
                ) : (
                    <Text style={styles.buttonText}>{title}</Text>
                )}
            </View>
        </TouchableOpacity>
    );
}