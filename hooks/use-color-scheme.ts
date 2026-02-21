import { useColorScheme as _useColorScheme } from 'react-native';

export function useColorScheme() {
  const color = _useColorScheme();
  return color ?? 'light';
}

export default useColorScheme;
