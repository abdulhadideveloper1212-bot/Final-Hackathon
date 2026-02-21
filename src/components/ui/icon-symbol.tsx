import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { OpaqueColorValue } from 'react-native';

export interface IconSymbolProps {
  name: React.ComponentProps<typeof MaterialIcons>['name'];
  size?: number;
  color?: string | OpaqueColorValue;
  style?: any;
}

export function IconSymbol({ name, size = 24, color, style }: IconSymbolProps) {
  return <MaterialIcons color={color} size={size} name={name} style={style} />;
}

export default IconSymbol;
