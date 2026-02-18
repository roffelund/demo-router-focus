# React Native Expo Navigation Demo

This demo showcases how component mounting and unmounting works with different navigation patterns in React Navigation with Expo Router.

## 🎯 Demo Structure

```
Root Stack
├── (tabs) - Tab Navigation
│   ├── Home - Nested Stack Navigation
│   │   ├── index (HomeIndex)
│   │   └── details (DetailsScreen)
│   └── Explore (ExploreScreen)
└── modal - Modal Stack (Presented On Top)
```

## 📱 What You'll Learn

### 1. **Tab Navigation (Home ↔ Explore)**

- **What happens**: Switching tabs unmounts the previous tab's components
- **Observe**:
  - Switch to Explore tab → HomeIndex gets UNMOUNTED
  - Switch back to Home → HomeIndex gets re-mounted (fresh render count)
  - Check console for lifecycle logs: `[HomeIndex] Component UNMOUNTED`

### 2. **Stack Navigation (Home → Details)**

- **What happens**: Pushing a new screen keeps previous screens mounted
- **Observe**:
  - Tap "Go to Details" → DetailsScreen mounts while HomeIndex stays mounted
  - Both screens are mounted simultaneously
  - HomeIndex is BLURRED but not unmounted
  - Go back → DetailsScreen unmounts, HomeIndex becomes focused again

### 3. **Modal Stack (Home → Modal)**

- **What happens**: Modals present ON TOP of existing screens without unmounting them
- **Observe**:
  - Tap "Open Modal" → ModalScreen mounts on top
  - Home tab and Tabs Layout stay mounted
  - HomeIndex is BLURRED but stays mounted
  - Close modal → Everything returns to previous state (no remount)

## 🔍 Key Differences

| Navigation Type    | Previous Screen | Lifecycle                      |
| ------------------ | --------------- | ------------------------------ | --------------- |
| **Tab Navigation** | Unmounted       | Switch tab → unmount → remount |
| **Stack Push**     | Stays Mounted   | Push → blur                    | Pop → focus     |
| **Modal**          | Stays Mounted   | Present → blur                 | Dismiss → focus |

## 📊 Console Output Guide

### Tab Switch (Home to Explore)

```
[HomeIndex] Screen BLURRED
[HomeStack Layout] Component UNMOUNTED
[HomeIndex] Component UNMOUNTED
[ExploreScreen] Component MOUNTED
[ExploreScreen] Screen FOCUSED
```

### Stack Push (Home to Details)

```
[HomeIndex] Screen BLURRED
[DetailsScreen] Component MOUNTED
[DetailsScreen] Screen FOCUSED
```

### Modal Open (Home to Modal)

```
[HomeIndex] Screen BLURRED
[ModalScreen] Component MOUNTED
[ModalScreen] Screen FOCUSED
```

## 🚀 How to Run

```bash
# Install dependencies
npm install

# Run on web
npm run web

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 🔌 Open DevTools Console

- **Web**: Press `F12` → Console tab
- **iOS/Android**: Use `expo-dev-client` and open DevTools from Expo app

## 📚 Files Structure

```
app/
├── _layout.tsx              # Root stack with modal
├── modal.tsx                # Modal screen
└── (tabs)/
    ├── _layout.tsx          # Tab navigation setup
    ├── explore.tsx          # Explore tab
    └── home/
        ├── _layout.tsx      # Home stack layout
        ├── index.tsx        # Home screen
        └── details.tsx      # Details screen (nested)

hooks/
└── useLifecycleTracking.ts  # Custom hook for logging mount/unmount

components/
└── ComponentStatus.tsx       # Component showing mounted status
```

## 🎓 Key Takeaways

1. **Tab Navigation**: Unmounts inactive tabs (saves memory)
2. **Stack Navigation**: Keeps screens in memory, just changes focus
3. **Modal Navigation**: Presents on top without affecting underlying stack
4. **useFocusEffect**: Fires when screen gains/loses focus (even if not mounted)
5. **useEffect return**: Called when component unmounts

## 🔗 Useful Hooks Used

```tsx
// Track component lifecycle
const renderCount = useLifecycleTracking("ComponentName");

// This hook logs:
// - When component mounts/unmounts
// - When screen gains/loses focus
// - Current render count
```

## 💡 Try These Experiments

1. **Tab Navigation Test**
   - Home → Explore → Home → check render count (will reset)
   - Notice HomeStack and HomeIndex both unmount

2. **Stack Navigation Test**
   - Home → Details → Home (back button)
   - Notice DetailsScreen unmounts on back

3. **Modal Test**
   - Home → Open Modal → Close Modal
   - Notice nothing unmounted, just focus changed

4. **Mixed Navigation Test**
   - Home → Details → Open Modal
   - Notice DetailScreen stays mounted while Modal presents on top

## 📖 Further Reading

- [React Navigation Docs](https://reactnavigation.org)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [Component Lifecycle in React Hooks](https://react.dev/reference/react/useEffect)
