import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { theme } from '../utils/Theme';

const CustomInput = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry,
    keyboardType = 'default',
    error,
    icon: Icon,
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View className="mb-4">
            {label && <Text className="text-gray-700 font-semibold mb-2">{label}</Text>}
            <View
                className={`flex-row items-center border rounded-lg px-3 py-2 bg-white ${
                    isFocused ? 'border-blue-500 border-2' : 'border-gray-300'
                } ${error ? 'border-red-500' : ''}`}
            >
                {Icon && <Icon size={20} color={theme.colors.textSecondary} className="mr-2" />}
                <TextInput
                    className="flex-1 text-base text-gray-800"
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={theme.colors.textSecondary}
                    secureTextEntry={secureTextEntry && !showPassword}
                    keyboardType={keyboardType}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />
                {secureTextEntry && (
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        {showPassword ? (
                            <EyeOff size={20} color={theme.colors.textSecondary} />
                        ) : (
                            <Eye size={20} color={theme.colors.textSecondary} />
                        )}
                    </TouchableOpacity>
                )}
            </View>
            {error && <Text className="text-red-500 text-xs mt-1">{error}</Text>}
        </View>
    );
};

export default CustomInput;