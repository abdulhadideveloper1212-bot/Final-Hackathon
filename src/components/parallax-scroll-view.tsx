import React, { ReactNode } from 'react';
import { ScrollView, ScrollViewProps, View } from 'react-native';
import { useColorScheme } from '../../hooks/use-color-scheme';

interface ParallaxScrollViewProps extends ScrollViewProps {
  headerBackgroundColor: { light: string; dark: string };
  headerImage: ReactNode;
  children: ReactNode;
}

export default function ParallaxScrollView({
  headerBackgroundColor,
  headerImage,
  children,
  style,
  ...props
}: ParallaxScrollViewProps) {
  const colorScheme = useColorScheme();
  const backgroundColor =
    headerBackgroundColor[colorScheme === 'dark' ? 'dark' : 'light'];

  return (
    <ScrollView
      style={[
        { backgroundColor },
        style,
      ]}
      scrollEventThrottle={16}
      {...props}
    >
      <View style={{ height: 250, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' }}>
        {headerImage}
      </View>
      {children}
    </ScrollView>
  );
}
