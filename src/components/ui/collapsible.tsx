import React, { ReactNode } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { IconSymbol } from './icon-symbol';

interface Props {
  title: string;
  children: ReactNode;
}

export function Collapsible({ title, children }: Props) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <View style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, marginBottom: 16 }}>
      <TouchableOpacity
        onPress={() => setIsOpen(!isOpen)}
        style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#f9fafb' }}
      >
        <Text style={{ fontSize: 16, fontWeight: '600' }}>{title}</Text>
        <IconSymbol name={isOpen ? 'expand-less' : 'expand-more'} size={24} color="#666" />
      </TouchableOpacity>
      {isOpen && (
        <View style={{ padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb' }}>
          {children}
        </View>
      )}
    </View>
  );
}

export default Collapsible;
