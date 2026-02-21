import React from 'react';
import { TouchableOpacity, Text, Linking } from 'react-native';

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
}

export function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <TouchableOpacity onPress={() => Linking.openURL(href)}>
      <Text style={{ color: '#0a7ea4', textDecorationLine: 'underline' }}>{children}</Text>
    </TouchableOpacity>
  );
}

export default ExternalLink;
