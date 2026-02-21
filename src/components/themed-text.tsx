import React, { ReactNode } from 'react';
import { Text, TextProps } from 'react-native';
import { useColorScheme } from '../../hooks/use-color-scheme';
import { Colors } from '../../constants/theme';

interface ThemedTextProps extends TextProps {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'subtitle' | 'defaultSemiBold' | 'link';
  children: ReactNode;
}

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  children,
  ...rest
}: ThemedTextProps) {
  const colorScheme = useColorScheme();
  const color = colorScheme === 'light' ? lightColor : darkColor;
  const defaultColor = Colors[colorScheme].text;

  const typeStyles = {
    default: { fontSize: 16, fontWeight: '400' as const },
    title: { fontSize: 32, fontWeight: 'bold' as const },
    subtitle: { fontSize: 20, fontWeight: '600' as const },
    defaultSemiBold: { fontSize: 16, fontWeight: '600' as const },
    link: { fontSize: 16, fontWeight: '600' as const, color: '#0a7ea4' },
  } as const;

  return (
    <Text
      style={[
        { color: color || defaultColor },
        typeStyles[type],
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export default ThemedText;
