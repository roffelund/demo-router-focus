import { RouteSitemap } from "@/components/RouteSitemap";
import { useLifecycleTracking } from "@/hooks/useLifecycleTracking";

export default function HomeIndex() {
  useLifecycleTracking("FirstTabIndex");

  return <RouteSitemap />;
}
