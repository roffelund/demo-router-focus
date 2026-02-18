# 📱 React Native Expo Navigation Demo - Setup Complete!

Your interactive component lifecycle demo is ready to explore how React Navigation handles mounting, unmounting, focusing, and blurring of components.

## ✅ What's Included

### 1. **Three Navigation Patterns**

- **Tab Navigation** - Home & Explore tabs
- **Stack Navigation** - Home tab with nested Details screen
- **Modal Navigation** - Modal presented on top of existing screens

### 2. **Real-Time Lifecycle Tracking**

- Visual component status indicators (green boxes showing what's mounted)
- Console logging for mount/unmount/focus/blur events
- Render count tracking for each component instance
- Color-coded lifecycle messages

### 3. **Interactive Demonstrations**

- Buttons to navigate between screens
- Live explanations of what's happening
- Console output examples for each navigation action

## 🚀 Quick Start

### Development Server (Recommended for Learning)

```bash
npm run web
```

Then:

- Press **F12** to open DevTools
- Go to **Console** tab
- Navigate and watch the lifecycle events in real-time!

### iOS

```bash
npm run ios
```

### Android

```bash
npm run android
```

## 📂 Project Structure

```
app/
├── _layout.tsx                 # Root stack layout
├── modal.tsx                   # Modal screen
└── (tabs)/
    ├── _layout.tsx             # Tab navigation setup
    ├── explore.tsx             # Explore tab screen
    └── home/
        ├── _layout.tsx         # Home stack layout
        ├── index.tsx           # Home screen
        └── details.tsx         # Details screen (nested)

hooks/
└── useLifecycleTracking.ts     # Custom hook for lifecycle logging

components/
└── ComponentStatus.tsx         # Shows component mount status visually
```

## 📖 Documentation Files

1. **DEMO_GUIDE.md** - Full walkthrough of all patterns with examples
2. **LIFECYCLE_REFERENCE.md** - Quick reference card for lifecycle events
3. **DEBUGGING_GUIDE.md** - Experiments and troubleshooting tips
4. **README.md** - Expo project documentation

## 🎯 Key Learning Outcomes

After exploring this demo, you'll understand:

✨ **Tab Navigation**

- Unmounts inactive tabs to save memory
- Fresh component instance each time you return
- Best for completely independent flows

✨ **Stack Navigation**

- Keeps previous screens in memory (just changes focus)
- Preserves state when navigating back
- Best for hierarchical flows (detail > back to list)

✨ **Modal Navigation**

- Presents on top without affecting underlying screens
- Complete state preservation
- Best for temporary overlays or interruptions

## 🧪 First Experiment to Try

1. Open app in web: `npm run web`
2. Open DevTools console: Press **F12**
3. Navigate: Home → Explore → Home
4. **Observe**: HomeIndex render count resets and console shows unmount logs
5. Scroll up in console to see the lifecycle sequence

## 🔍 What to Look For

On each screen, you'll see:

- **Green status boxes** - Shows which components are currently mounted
- **Render count** - How many times this component instance has rendered
- **Section explanations** - What's happening in the navigation architecture
- **Console output** - Expected logs for that navigation action

## 💡 Advanced: Customization Ideas

Want to extend the demo? Try adding:

```tsx
// Track state changes
const [counter, setCounter] = useState(0);

useFocusEffect(() => {
  console.log(`[ScreenName] Focused with counter=${counter}`);
});
```

Or track a piece of data:

```tsx
useFocusEffect(() => {
  const checkData = async () => {
    console.log("Screen is visible, loading data...");
  };
  checkData();
});
```

## 📚 Hooks Reference

```tsx
// For mount/unmount lifecycle
useEffect(() => {
  console.log("Component mounted");
  return () => console.log("Component unmounted");
}, []);

// For focus/blur lifecycle (fires every time screen becomes visible)
useFocusEffect(() => {
  console.log("Screen focused");
  return () => console.log("Screen blurred");
});
```

## 🆘 Troubleshooting

**Console not showing?**

- Web: Make sure DevTools is open (F12)
- Mobile: Use `npm run web` first to test

**Lifecycle events not appearing?**

- Check you're looking at the right console
- Make sure DevTools is open before navigation

**Render counts wrong?**

- If component unmounts, its render count resets on remount
- This is expected behavior for tab navigation

## 📱 Test On All Platforms

For best understanding, test on:

1. **Web** (easiest debugging with DevTools)
2. **iOS** (most common for React Native apps)
3. **Android** (test cross-platform behavior)

## 🎓 Next Steps

1. **Understand the lifecycle** - Complete all three navigation patterns
2. **Read the guides** - Check LIFECYCLE_REFERENCE.md for quick facts
3. **Run experiments** - Try the test sequences in DEBUGGING_GUIDE.md
4. **Customize it** - Add your own screens and navigation patterns
5. **Apply it** - Use these patterns in your own Expo projects

## 📞 Need Help?

- Check **DEBUGGING_GUIDE.md** for common issues
- Review **DEMO_GUIDE.md** for detailed explanations
- Run `npm run web` for the best debugging experience

---

**Happy learning! 🚀**

Now start exploring: `npm run web`
