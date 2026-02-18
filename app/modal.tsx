import { MountedComponentsList } from "@/components/MountedComponentsList";
import { useLifecycleTracking } from "@/hooks/useLifecycleTracking";
import { View } from "react-native";

export default function ModalScreen() {
  useLifecycleTracking("ModalScreen");

  return (
    <View style={{ flex: 1 }}>
      <MountedComponentsList />
    </View>
  );
}
