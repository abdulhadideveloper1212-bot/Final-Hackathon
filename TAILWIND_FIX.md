# Tailwind CSS Fix Instructions

## 🔧 What Was Fixed

1. ✅ **Created metro.config.js** - Essential for NativeWind to process CSS files
2. ✅ **Fixed babel.config.js** - Corrected the preset order for proper JSX transformation
3. ✅ **Cleaned CustomButton.js** - Removed leftover StyleSheet code
4. ✅ **Fixed imports** - Removed invalid nativewind imports

## 🚀 Next Steps (IMPORTANT)

### Step 1: Clear Cache and Restart
Run this command to clear the expo cache and restart the bundler:

```bash

```

Or if using yarn:
```bash
yarn start --clear
```

### Step 2: Choose Your Platform
```bash
# For iOS
npm run ios

# For Android
npm run android

# For Web
npm run web
```

## 🎨 Using Tailwind in Components

Now you can use Tailwind classes in all your components:

```tsx
import { View, Text } from 'react-native';

export default function MyScreen() {
  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold text-blue-600 mb-4">
        Hello Tailwind!
      </Text>
      <View className="bg-gray-100 rounded-lg p-4 mb-4">
        <Text className="text-gray-700">This is styled with Tailwind</Text>
      </View>
    </View>
  );
}
```

## ✅ Files Updated

- ✅ `metro.config.js` - NEW
- ✅ `babel.config.js` - FIXED (preset order)
- ✅ `global.css` - CREATED
- ✅ `tailwind.config.js` - CREATED
- ✅ `src/components/CustomButton.js` - CLEANED & CONVERTED
- ✅ `src/components/CustomInput.js` - CONVERTED
- ✅ `app/_layout.tsx` - UPDATED to import global.css

## 🐛 Common Issues & Solutions

### Issue: Styles not appearing
**Solution:** Run `npm start -- --clear` to clear the cache

### Issue: className not recognized
**Solution:** Make sure you're using `className` (not `style`) on React Native components:
```jsx
// ✅ CORRECT
<View className="p-4 bg-white rounded-lg">

// ❌ WRONG
<View style={{ padding: 16, backgroundColor: 'white' }} className="p-4 bg-white rounded-lg">
```

### Issue: Custom colors not working
**Solution:** They are defined in `tailwind.config.js`:
```jsx
// Use custom colors
<View className="bg-primary"> {/* #007AFF */}
<View className="bg-secondary"> {/* #5AC8FA */}
<View className="bg-danger"> {/* #FF3B30 */}
<View className="bg-success"> {/* #34C759 */}
<View className="bg-warning"> {/* #FF9500 */}
```

## 📚 Tailwind Classes Reference

```jsx
// Spacing: p-4 (padding), m-4 (margin), gap-4
<View className="p-4 m-2 gap-2">

// Colors: bg-blue-500, text-red-600, border-gray-300
<View className="bg-blue-500">
  <Text className="text-white">

// Sizing: w-full, h-12, w-1/2
<View className="w-full h-12">

// Flexbox: flex, flex-1, flex-row, justify-center, items-center
<View className="flex-1 flex-row justify-center items-center">

// Borders: border, rounded-lg, border-2
<View className="border-2 border-gray-300 rounded-lg">

// Text: font-bold, text-lg, text-center
<Text className="font-bold text-lg text-center">

// Shadows: shadow, shadow-lg
<View className="shadow-lg">
```

## ✨ Start Converting Other Screens

Replace StyleSheet usage with Tailwind className in:
- `src/screens/LoginScreen.js`
- `src/screens/SignUpScreen.js`
- `src/screens/DashboardScreen.js`
- Other screen files

Example conversion:

```jsx
// ❌ OLD (StyleSheet)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
});

<View style={styles.container}>

// ✅ NEW (Tailwind)
<View className="flex-1 p-4 bg-white">
```

---

**Now run:** `npm start -- --clear` and test your app!
npm start -- --clear