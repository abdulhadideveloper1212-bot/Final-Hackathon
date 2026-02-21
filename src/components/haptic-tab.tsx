import React from 'react';
import { Platform, PressableProps } from 'react-native';
import * as Haptics from 'expo-haptics';

function HapticTab(props: PressableProps) {
  const onPress = props.onPress;

  const handlePress = () => {
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress?.(null as any);
  };

  return <>{props.children}</>;
}

export { HapticTab };
