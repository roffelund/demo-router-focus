import { RouteSitemap } from "@/components/RouteSitemap";
import { useLifecycleTracking } from "@/hooks/useLifecycleTracking";

export default function NestedScreenTwo() {
  useLifecycleTracking("NestedScreenTwo");

  return <RouteSitemap />;
}
