import { RouteSitemap } from "@/components/RouteSitemap";
import { useLifecycleTracking } from "@/hooks/useLifecycleTracking";

export default function NestedScreenOne() {
  useLifecycleTracking("NestedScreenOne");

  return <RouteSitemap />;
}
