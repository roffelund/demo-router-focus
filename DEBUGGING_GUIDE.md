# Debugging Tips & Experiments

## 🔧 Console Logging Setup

The `useLifecycleTracking` hook automatically logs to console. Open DevTools to see output:

### Web

- Press `F12` → Console tab
- You'll see color-coded messages with timestamps

### iOS/Android

- Run with: `npx expo start`
- Press `j` to open debugger
- Or use: `npm run web` to debug on web first

## 🧪 Experiments to Try

### Experiment 1: Tab Unmounting

**Goal**: Observe tab screens being unmounted

**Steps**:

1. Start on Home tab
2. Watch console (you should see HomeIndex mounted)
3. **Tap Explore tab** ← Watch the unmount logs!
4. **Switch back to Home** ← Watch it remount with fresh state
5. Check: Did render count reset to 1?

**Expected**: HomeIndex renders twice with reset count

---

### Experiment 2: Stack Memory Preservation

**Goal**: Observe stack screens staying mounted

**Steps**:

1. On Home tab, note the state (e.g., scroll position could be tracked)
2. **Tap "Go to Details"**
3. Watch: Details mounts but Home STAYS mounted (blurred)
4. **Go back**
5. Check: Did Home stay exactly as you left it?

**Expected**: Home screen state preserved (if you had scrolled, it's still scrolled)

---

### Experiment 3: Modal Stack Behavior

**Goal**: See modal presented on top without unmounting

**Steps**:

1. On Home tab
2. **Tap "Open Modal"**
3. Watch console: Modal mounts, Home blurs (NOT unmounted)
4. **Close Modal** (tap Close button)
5. Watch: Modal unmounts, Home focuses again
6. Check: Is everything exactly as you left it?

**Expected**: Perfect state restoration, no remount

---

### Experiment 4: Complex Navigation

**Goal**: Test nested scenarios

**Steps**:

1. Home → Details (stack push)
2. Details → Open Modal (modal on stack)
3. Watch the component state display
4. Close Modal
5. Go back to Home

**Expected**:

```
Mounted Stack:
- DetailsScreen ✓
- HomeStack ✓
- HomeIndex ✓
- ModalScreen ✓ (on top)

Focused: ModalScreen
Blurred: DetailsScreen, HomeIndex
```

---

## 🐛 Debugging Tricks

### 1. Add Custom Logging

Edit `useLifecycleTracking.ts` to add more info:

```tsx
export function useLifecycleTracking(
  componentName: string,
  additionalData?: any,
) {
  useEffect(() => {
    console.log(`✅ [${componentName}] MOUNTED`, additionalData);
    return () => {
      console.log(`❌ [${componentName}] UNMOUNTED`);
    };
  }, [componentName, additionalData]);

  // ... rest of hook
}
```

### 2. Track State Changes

Add this to any screen to see state updates:

```tsx
const [count, setCount] = useState(0);

useFocusEffect(() => {
  console.log(`[ScreenName] Focused with count=${count}`);
});

useEffect(() => {
  console.log(`[ScreenName] State changed: count=${count}`);
}, [count]);
```

### 3. Performance Monitoring

```tsx
useEffect(() => {
  console.time("ComponentRender");
  return () => {
    console.timeEnd("ComponentRender");
  };
}, []);
```

---

## 📋 Checklist: What to Observe

When navigating, check:

- [ ] Did the source screen show "BLURRED"?
- [ ] Did the target screen show "MOUNTED"?
- [ ] Did the target screen show "FOCUSED"?
- [ ] Was anything unmounted unexpectedly?
- [ ] Are render counts correct?
- [ ] Did component state persist (if applicable)?

---

## 🎬 Step-by-Step Test Sequence

Run through this exact sequence and note console output:

1. **App starts**
   - Expect: HomeIndex mounts & focuses
2. **Switch to Explore**
   - Expect: HomeIndex blurs, unmounts; ExploreScreen mounts, focuses
3. **Switch to Home**
   - Expect: ExploreScreen unmounts; HomeStack/HomeIndex mount, focus
   - Note: Render count of HomeIndex resets!
4. **Tap Details**
   - Expect: HomeIndex blurs; DetailsScreen mounts, focuses
   - Note: HomeIndex stays mounted!
5. **Go Back**
   - Expect: DetailsScreen blurs, unmounts; HomeIndex focuses
6. **Tap Open Modal**
   - Expect: HomeIndex blurs; ModalScreen mounts, focuses
   - Note: HomeStack & HomeIndex still mounted!
7. **Close Modal**
   - Expect: ModalScreen blurs, unmounts; HomeIndex focuses
   - Note: Everything returns to exact state!
8. **Switch to Explore**
   - Expect: HomeIndex blurs, unmounts; ExploreScreen mounts, focuses

---

## 🔍 What Each Component Shows

### Green Status Boxes

Display three pieces of info:

- **Name**: Component identifier
- **Render #**: How many times this instance has rendered
- **✓ Mounted**: Visual confirmation it's in memory

### Console Logs

Four types of messages (watch colors):

```
[ComponentName] Component MOUNTED     ← First time loaded
[ComponentName] Screen FOCUSED        ← Just became visible
[ComponentName] Screen BLURRED        ← Lost focus
[ComponentName] Component UNMOUNTED   ← Removed from memory
```

---

## 💡 Pro Tips

1. **Keep console open** while navigating to see real-time updates
2. **Screenshot the screen** before and after navigation to compare
3. **Test on both Web and Mobile** - behavior might differ
4. **Use TimeTravel Debugging** - React Native DevTools can replay navigation
5. **Add custom colors to logs** - Makes them easier to scan:
   ```tsx
   console.log(`%c[${name}] MOUNTED`, "color: green; font-weight: bold;");
   ```

---

## ❓ Troubleshooting

### Console not showing?

- Web: Make sure DevTools is open (F12)
- Mobile: Use `npx expo start` and press `j` for debugger

### Lifecycle events not firing?

- Check component name matches what you're checking for
- Make sure you're looking at the right screen
- Check if component actually mounted (is parent rendered?)

### State not persisting?

- Is the component being unmounted? (Check console)
- Are you resetting state in useEffect?
- Is the parent being re-rendered?
