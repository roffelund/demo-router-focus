# 🗺️ Navigation Architecture Map

This visual guide shows the complete navigation structure of your demo.

## App Navigation Tree

```
┌─────────────────────────────────────────────────────────────┐
│                     ROOT LAYOUT                             │
│              (app/_layout.tsx)                              │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Stack Navigator                                    │  │
│  │                                                     │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │ (tabs) - TAB NAVIGATOR                     │    │  │
│  │  │ app/(tabs)/_layout.tsx                     │    │  │
│  │  │                                            │    │  │
│  │  │ ┌────────────────────┬────────────────┐   │    │  │
│  │  │ │   HOME TAB         │  EXPLORE TAB   │   │    │  │
│  │  │ │ app/(tabs)/home/   │ app/(tabs)/    │   │    │  │
│  │  │ │ _layout.tsx        │ explore.tsx    │   │    │  │
│  │  │ │ (Stack Navigator)  │ (Single        │   │    │  │
│  │  │ │                    │  Screen)       │   │    │  │
│  │  │ │ ┌─────────────┐   │                │   │    │  │
│  │  │ │ │  HOME index │   │ Shows how Tab │   │    │  │
│  │  │ │ │ index.tsx   │   │ navigation    │   │    │  │
│  │  │ │ │ (Screen)    │   │ unmounts      │   │    │  │
│  │  │ │ │             │   │ inactive tabs │   │    │  │
│  │  │ │ │ ┌─────────┐ │   │                │   │    │  │
│  │  │ │ │ │ DETAILS │ │   │                │   │    │  │
│  │  │ │ │ │details. │ │   │                │   │    │  │
│  │  │ │ │ │ tsx     │ │   │                │   │    │  │
│  │  │ │ │ │(pushed) │ │   │                │   │    │  │
│  │  │ │ │ └─────────┘ │   │                │   │    │  │
│  │  │ │ └─────────────┘   │                │   │    │  │
│  │  │ │                    │                │   │    │  │
│  │  │ │ Shows how Stack    │                │   │    │  │
│  │  │ │ navigation keeps   │                │   │    │  │
│  │  │ │ screens mounted    │                │   │    │  │
│  │  │ └────────────────────┴────────────────┘   │    │  │
│  │  │                                            │    │  │
│  │  │ Shows Tab Navigation behavior             │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  │                                                     │  │
│  │  ┌────────────────────────────────────────────┐    │  │
│  │  │ MODAL - Presented on top of Tabs          │    │  │
│  │  │ app/modal.tsx                             │    │  │
│  │  │ (presentation: 'modal')                   │    │  │
│  │  │                                           │    │  │
│  │  │ Shows how Modal navigation keeps parent  │    │  │
│  │  │ screens mounted but presents on top      │    │  │
│  │  └────────────────────────────────────────────┘    │  │
│  │                                                     │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Navigation Flow Diagram

### Tab Navigation Flow

```
    HOME TAB              EXPLORE TAB
        ↓                     ↓
 HomeStack mounted ←→ HomeStack UNmounted
 HomeIndex mounted ←→ HomeIndex UNmounted
 ExploreScreen --- ←→ ExploreScreen mounted
      (unmounted)
```

### Stack Navigation Flow (Within Home Tab)

```
HOME INDEX          DETAILS SCREEN
   ↓                    ↓
 Focused    →  HomeIndex BLURred
 Mounted       DetailsScreen MOUNTED & FOCUSED
              (Both stay mounted!)
```

### Modal Navigation Flow

```
HOME INDEX             MODAL SCREEN
    ↓                      ↓
 BLURred (stays)  →  MODALScreen MOUNTED & FOCUSED
 (Still mounted!)     (Presented on top)
```

## Component Mount/Unmount States

### When Starting App

```
✓ MOUNTED: RootLayout
✓ MOUNTED: TabsLayout
✓ MOUNTED: HomeStackLayout
✓ MOUNTED: HomeIndex
✗ UNMOUNTED: ExploreScreen
✗ UNMOUNTED: DetailsScreen
✗ UNMOUNTED: ModalScreen
```

### After Switching to Explore Tab

```
✓ MOUNTED: RootLayout
✓ MOUNTED: TabsLayout
✗ UNMOUNTED: HomeStackLayout
✗ UNMOUNTED: HomeIndex
✓ MOUNTED: ExploreScreen
✗ UNMOUNTED: DetailsScreen
✗ UNMOUNTED: ModalScreen
```

### After Going to Details (from Home)

```
✓ MOUNTED: RootLayout
✓ MOUNTED: TabsLayout
✓ MOUNTED: HomeStackLayout
✓ MOUNTED: HomeIndex (BLURRED)
✓ MOUNTED: DetailsScreen (FOCUSED)
✗ UNMOUNTED: ExploreScreen
✗ UNMOUNTED: ModalScreen
```

### After Opening Modal (from Home)

```
✓ MOUNTED: RootLayout
✓ MOUNTED: TabsLayout
✓ MOUNTED: HomeStackLayout
✓ MOUNTED: HomeIndex (BLURRED)
✓ MOUNTED: ModalScreen (FOCUSED, on top)
✗ UNMOUNTED: ExploreScreen
✗ UNMOUNTED: DetailsScreen
```

## Screen State Reference

| Component             | Home Index | Details | Explore | Modal   |
| --------------------- | ---------- | ------- | ------- | ------- |
| **App Start**         | ✓ Mt+Fc    | ✗       | ✗       | ✗       |
| **Switch to Explore** | ✗          | ✗       | ✓ Mt+Fc | ✗       |
| **Go to Details**     | ✓ Mt+Bl    | ✓ Mt+Fc | ✗       | ✗       |
| **Open Modal**        | ✓ Mt+Bl    | ✗       | ✗       | ✓ Mt+Fc |
| **Details → Modal**   | ✓ Mt+Bl    | ✓ Mt+Bl | ✗       | ✓ Mt+Fc |

**Legend:**

- `Mt` = Mounted
- `Fc` = Focused
- `Bl` = Blurred
- `✗` = Unmounted

## File Hierarchy with Lifecycle

```
app/
├── _layout.tsx
│   └── LIFECYCLE: Mounts when app loads, unmounts when app closes
│
├── (tabs)/
│   ├── _layout.tsx
│   │   └── LIFECYCLE: Mounts with app, stays mounted throughout
│   │
│   ├── home/
│   │   ├── _layout.tsx
│   │   │   └── LIFECYCLE: Mounts on Home tab focus, UNmounts on other tab focus
│   │   │
│   │   ├── index.tsx (HomeIndex)
│   │   │   └── LIFECYCLE: Same as parent stack
│   │   │
│   │   └── details.tsx (DetailsScreen)
│   │       └── LIFECYCLE: Mounts on push, UNmounts on pop
│   │
│   └── explore.tsx (ExploreScreen)
│       └── LIFECYCLE: Mounts on tab focus, UNmounts on tab blur
│
└── modal.tsx (ModalScreen)
    └── LIFECYCLE: Mounts on present, UNmounts on dismiss
```

## Navigation Commands & Results

```
Command: Switch to Explore Tab
Result: [HomeStack] → [ExploreScreen]
        HomeIndex UNMOUNTS, ExploreScreen MOUNTS

Command: Go to Details
Result: [HomeIndex] → [DetailsScreen added to stack]
        HomeIndex BLURS, DetailsScreen MOUNTS
        (HomeIndex stays MOUNTED)

Command: Back Button
Result: [Stack pops DetailsScreen]
        DetailsScreen UNMOUNTS, HomeIndex FOCUSES
        (HomeIndex re-FOCUSED, not re-MOUNTED)

Command: Open Modal
Result: [Current Screen] + [Modal on top]
        Current Screen BLURS, Modal MOUNTS & FOCUSES
        (Current Screen stays MOUNTED)

Command: Close Modal
Result: [Modal removed]
        Modal UNMOUNTS, Previous Screen FOCUSES
        (Previous Screen re-FOCUSED, not re-MOUNTED)

Command: Switch tabs with Modal open
Result: [Modal must close first - that's how React Navigation works]
        Or: Switch tabs closes modal automatically in some configs
```

## Lifecycle Event Timeline

### Tab Switch: Home → Explore

```
Timeline:
├─ [HomeIndex] Screen BLURRED
├─ [HomeStackLayout] Component UNMOUNTED
├─ [HomeIndex] Component UNMOUNTED
├─ [ExploreScreen] Component MOUNTED
└─ [ExploreScreen] Screen FOCUSED
```

### Stack Push: Home → Details

```
Timeline:
├─ [HomeIndex] Screen BLURRED
├─ [DetailsScreen] Component MOUNTED
└─ [DetailsScreen] Screen FOCUSED
```

### Modal Open: Home → Modal

```
Timeline:
├─ [HomeIndex] Screen BLURRED
├─ [ModalScreen] Component MOUNTED
└─ [ModalScreen] Screen FOCUSED
```

## Key Insights by Navigation Type

### 🔄 Tab Navigation

```
Characteristic: UNMOUNTS previous tab
Memory: 🔴 Previous tab completely removed
Performance: ⚡ Good - frees memory
State: ❌ Resets on tab return
Use Case: Independent top-level flows
```

### 📚 Stack Navigation

```
Characteristic: KEEPS previous screen mounted
Memory: 🟢 Previous screens in memory
Performance: 💾 Uses more memory
State: ✅ Preserved on back
Use Case: Hierarchical flows
```

### 🔲 Modal Navigation

```
Characteristic: PRESENTS on top
Memory: 🟢 Previous screens untouched
Performance: 💾 Minimal overhead
State: ✅ Completely preserved
Use Case: Interruptions/dialogs
```

## Code Location Guide

| Pattern          | File                             | Line Range |
| ---------------- | -------------------------------- | ---------- |
| Tab Setup        | `app/(tabs)/_layout.tsx`         | All        |
| Home Stack       | `app/(tabs)/home/_layout.tsx`    | All        |
| Root Stack       | `app/_layout.tsx`                | All        |
| Lifecycle Hook   | `hooks/useLifecycleTracking.ts`  | All        |
| Status Component | `components/ComponentStatus.tsx` | All        |

---

**Use this map to understand where each navigation pattern is implemented!**
