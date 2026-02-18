import { useFocusEffect } from "@react-navigation/native";
import { useEffect } from "react";
import { useMountedComponents } from "./MountedComponentsContext";

export function useLifecycleTracking(componentName: string) {
  const { registerComponent, setFocused } = useMountedComponents();

  useEffect(() => {
    console.log(`[${componentName}] Component MOUNTED`);
    const unregister = registerComponent(componentName);
    return () => {
      console.log(`[${componentName}] Component UNMOUNTED`);
      unregister();
    };
  }, [componentName, registerComponent]);

  useFocusEffect(() => {
    console.log(`[${componentName}] Screen FOCUSED`);
    setFocused(componentName, true);
    return () => {
      console.log(`[${componentName}] Screen BLURRED`);
      setFocused(componentName, false);
    };
  });
}
