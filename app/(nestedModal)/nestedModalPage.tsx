import { RouteSitemap } from "@/components/RouteSitemap";
import { useLifecycleTracking } from "@/hooks/useLifecycleTracking";

export default function NestedModalPage() {
  useLifecycleTracking("NestedModalPage");

  return <RouteSitemap />;
}
