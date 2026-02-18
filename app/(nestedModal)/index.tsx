import { RouteSitemap } from "@/components/RouteSitemap";
import { useLifecycleTracking } from "@/hooks/useLifecycleTracking";

export default function NestedModalIndex() {
  useLifecycleTracking("NestedModalIndex");

  return <RouteSitemap />;
}
