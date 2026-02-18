import { RouteSitemap } from "@/components/RouteSitemap";
import { useLifecycleTracking } from "@/hooks/useLifecycleTracking";

export default function SecondTab() {
  useLifecycleTracking("SecondTab");

  return <RouteSitemap />;
}
