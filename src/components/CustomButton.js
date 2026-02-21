import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { theme } from '../utils/Theme';

const CustomButton = ({ title, onPress, type = 'primary', loading = false, style, textStyle }) => {
    const isSecondary = type === 'secondary';
    const isOutline = type === 'outline';

    const baseClasses = "w-full py-3 px-4 rounded-lg items-center justify-center";
    const primaryClasses = "bg-blue-500";
    const secondaryClasses = "bg-gray-400";
    const outlineClasses = "border-2 border-blue-500";
    const disabledClasses = "opacity-50";

    const buttonClass = `
        ${baseClasses}
        ${isSecondary ? secondaryClasses : primaryClasses}
        ${isOutline ? outlineClasses : ''}
        ${loading ? disabledClasses : ''}
    `;

    const textColorClass = isOutline ? "text-blue-500" : "text-white";

    return (
        <TouchableOpacity
            className={buttonClass}
            style={style}
            onPress={onPress}
            disabled={loading}
            activeOpacity={0.7}
        >
            {loading ? (
                <ActivityIndicator color={isOutline ? theme.colors.primary : theme.colors.white} />
            ) : (
                <Text
                    className={`font-semibold text-base ${textColorClass}`}
                    style={textStyle}
                >
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

export default CustomButton;