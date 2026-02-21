import React, { ReactNode } from 'react';
import { View, ViewProps } from 'react-native';
import { useColorScheme } from '../../hooks/use-color-scheme';
import { Colors } from '../../constants/theme';

interface ThemedViewProps extends ViewProps {
  lightColor?: string;
  darkColor?: string;
  children: ReactNode;
}

export function ThemedView({
  style,
  lightColor,
  darkColor,
  children,
  ...otherProps
}: ThemedViewProps) {
  const colorScheme = useColorScheme();
  const backgroundColor =
    colorScheme === 'light'
      ? lightColor || Colors.light.background
      : darkColor || Colors.dark.background;

  return (
    <View style={[{ backgroundColor }, style]} {...otherProps}>
      {children}
    </View>
  );
}

export default ThemedView;
