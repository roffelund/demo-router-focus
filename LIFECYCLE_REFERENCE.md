# Component Lifecycle Reference Card

## Navigation Patterns at a Glance

### 🔄 Tab Navigation

```
Switch Tab:  Unmount Previous → Mount New
Memory:      🔴 Previous tab NOT in memory
State:       ❌ Resets on return
Focus:       Changes to new tab
```

### 📚 Stack Navigation

```
Push Screen: Previous Stays Mounted → Add New
Memory:      🟢 Previous screen still in memory
State:       ✅ Preserved when returning
Focus:       Changes to new screen
```

### 🔲 Modal Navigation

```
Open Modal:  Previous Stays Mounted + Blurred → Present Modal
Memory:      🟢 Previous screen still in memory
State:       ✅ Completely preserved
Focus:       Changes to modal only
```

## Lifecycle Hooks Behavior

### useEffect()

```tsx
useEffect(() => {
  // Runs when component MOUNTS or dependencies change
  console.log("Component mounted");

  return () => {
    // Runs when component UNMOUNTS
    console.log("Component unmounted");
  };
}, []);
```

### useFocusEffect()

```tsx
useFocusEffect(() => {
  // Runs EVERY TIME screen comes into focus
  console.log("Screen focused");

  return () => {
    // Runs when screen loses focus
    console.log("Screen blurred");
  };
});
```

## Which Events Fire?

| Scenario    | Mount | Unmount | Focus | Blur |
| ----------- | ----- | ------- | ----- | ---- |
| Tab Switch  | ✅    | ✅      | ✅    | ✅   |
| Stack Push  | ✅    | ❌      | ✅    | ✅   |
| Stack Pop   | ❌    | ✅      | ✅    | ✅   |
| Modal Open  | ✅    | ❌      | ✅    | ✅   |
| Modal Close | ❌    | ✅      | ✅    | ✅   |

## Expected Console Output for Each Action

### 1️⃣ Start on Home Tab

```
[HomeStack Layout] Component MOUNTED
[HomeIndex] Component MOUNTED
[HomeIndex] Screen FOCUSED
```

### 2️⃣ Switch to Explore Tab

```
[HomeIndex] Screen BLURRED
[HomeStack Layout] Component UNMOUNTED
[HomeIndex] Component UNMOUNTED
[ExploreScreen] Component MOUNTED
[ExploreScreen] Screen FOCUSED
```

### 3️⃣ Switch Back to Home Tab

```
[ExploreScreen] Screen BLURRED
[ExploreScreen] Component UNMOUNTED
[HomeStack Layout] Component MOUNTED
[HomeIndex] Component MOUNTED
[HomeIndex] Screen FOCUSED
```

### 4️⃣ Go to Details (Stack Push)

```
[HomeIndex] Screen BLURRED
[DetailsScreen] Component MOUNTED
[DetailsScreen] Screen FOCUSED
```

### 5️⃣ Go Back (Stack Pop)

```
[DetailsScreen] Screen BLURRED
[DetailsScreen] Component UNMOUNTED
[HomeIndex] Screen FOCUSED
```

### 6️⃣ Open Modal

```
[HomeIndex] Screen BLURRED
[ModalScreen] Component MOUNTED
[ModalScreen] Screen FOCUSED
```

### 7️⃣ Close Modal

```
[ModalScreen] Screen BLURRED
[ModalScreen] Component UNMOUNTED
[HomeIndex] Screen FOCUSED
```

## Key Insights

✨ **Each screen shows its current state in a green box** - you can visually confirm what's mounted!

📊 **Render count resets when:**

- Tab navigation returns (entire component remounted)
- Going back in stack (component unmounted then remounted if you navigate there again)

📊 **Render count persists when:**

- Moving to details in same stack (component stays mounted)
- Navigating to modal (component stays mounted, just blurred)

🎯 **Focus/Blur matters for:**

- Animations and timers (pause them in onBlur)
- Keyboard listeners
- Location tracking
- Real-time data updates
