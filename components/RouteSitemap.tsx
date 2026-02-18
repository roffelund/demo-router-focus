import { useMountedComponents } from "@/hooks/MountedComponentsContext";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface RouteItem {
  name: string;
  path: string;
  description?: string;
  children?: RouteItem[];
}

const ROUTES: RouteItem[] = [
  {
    name: "Root",
    path: "/",
    description: "App entry point",
    children: [
      {
        name: "Tabs Navigation",
        path: "(tabs)",
        description: "Main tab navigation",
        children: [
          {
            name: "FirstTab",
            path: "(tabs)/(firstTab)",
            description: "First Tab with nested stack",
            children: [
              {
                name: "First Tab Index",
                path: "(tabs)/(firstTab)/",
                description: "Default FirstTab screen",
              },
              {
                name: "Nested Screen One",
                path: "(tabs)/(firstTab)/nestedScreenOne",
                description: "Nested screen in FirstTab stack",
              },
              {
                name: "Nested Screen Two",
                path: "(tabs)/(firstTab)/nestedScreenTwo",
                description: "Another nested screen in FirstTab stack",
              },
            ],
          },
          {
            name: "SecondTab",
            path: "secondTab",
            description: "Second Tab screen",
          },
        ],
      },
      {
        name: "Modal",
        path: "modal",
        description: "Modal presentation (on top of tabs)",
      },
      {
        name: "Nested Modal",
        path: "(nestedModal)",
        description: "Nested modal navigation",
        children: [
          {
            name: "Nested Modal Index",
            path: "(nestedModal)/",
            description: "Default nested modal screen",
          },
          {
            name: "Nested Modal Page",
            path: "(nestedModal)/nestedModalPage",
            description: "Nested modal page",
          },
        ],
      },
    ],
  },
];

function RouteNode({
  route,
  level = 0,
  onNavigate,
}: {
  route: RouteItem;
  level?: number;
  onNavigate: (path: string) => void;
}) {
  const [expanded, setExpanded] = useState(level < 2);
  const hasChildren = route.children && route.children.length > 0;
  const indent = level * 20;

  return (
    <View>
      <TouchableOpacity
        style={[
          styles.routeItem,
          { marginLeft: indent },
          !hasChildren && styles.leafRoute,
        ]}
        onPress={() => {
          if (hasChildren) {
            setExpanded(!expanded);
          } else {
            onNavigate(route.path);
          }
        }}
      >
        <View style={styles.routeHeader}>
          {hasChildren && (
            <Text style={styles.expandIcon}>{expanded ? "▼" : "▶"}</Text>
          )}
          {!hasChildren && <Text style={styles.expandIcon}>• </Text>}
          <View style={styles.routeInfo}>
            <Text style={styles.routeName}>{route.name}</Text>
            {route.description && (
              <Text style={styles.routeDescription}>{route.description}</Text>
            )}
            {!hasChildren && (
              <Text style={styles.routePath}>
                {route.path === "/" ? "Root" : `/${route.path}`}
              </Text>
            )}
          </View>
        </View>
        {!hasChildren && (
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => onNavigate(route.path)}
          >
            <Text style={styles.navButtonText}>→</Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      {hasChildren && expanded && (
        <View>
          {route.children!.map((child, idx) => (
            <RouteNode
              key={idx}
              route={child}
              level={level + 1}
              onNavigate={onNavigate}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export function RouteSitemap() {
  const router = useRouter();
  const { mountedComponents } = useMountedComponents();

  const handleNavigate = (path: string) => {
    if (path === "/" || path === "(tabs)") return;
    router.push(path as any);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Routes & Components</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Mounted Components Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            📊 Mounted Components ({mountedComponents.length})
          </Text>
          {mountedComponents.length === 0 ? (
            <Text style={styles.noItems}>No components mounted</Text>
          ) : (
            mountedComponents.map((component) => (
              <View key={component.name} style={styles.componentItem}>
                <Text style={styles.componentName}>{component.name}</Text>
                <Text
                  style={[
                    styles.componentStatus,
                    component.isFocused && styles.focused,
                  ]}
                >
                  {component.isFocused ? "👁️ Focused" : "🔲 Blurred"}
                </Text>
              </View>
            ))
          )}
        </View>

        <View style={styles.divider} />

        {/* Routes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🗺️ Route Map</Text>
          {ROUTES.map((route, idx) => (
            <RouteNode key={idx} route={route} onNavigate={handleNavigate} />
          ))}
        </View>
      </ScrollView>

      <Text style={styles.legend}>
        Tap to expand routes, tap arrows to navigate
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  routeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginVertical: 2,
    backgroundColor: "#f9f9f9",
    borderRadius: 6,
    marginBottom: 4,
  },
  leafRoute: {
    backgroundColor: "#f0f7ff",
    borderLeftWidth: 3,
    borderLeftColor: "#2196F3",
  },
  routeHeader: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  expandIcon: {
    fontSize: 12,
    color: "#FF9800",
    fontWeight: "600",
    marginRight: 8,
    width: 16,
  },
  routeInfo: {
    flex: 1,
  },
  routeName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  routeDescription: {
    fontSize: 11,
    color: "#999",
    marginTop: 2,
  },
  routePath: {
    fontSize: 10,
    color: "#666",
    fontStyle: "italic",
    marginTop: 2,
  },
  navButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#2196F3",
    borderRadius: 4,
  },
  navButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  legend: {
    fontSize: 11,
    color: "#999",
    padding: 12,
    textAlign: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333",
    marginBottom: 8,
    paddingHorizontal: 8,
  },
  componentItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginVertical: 2,
    backgroundColor: "#f0f7ff",
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: "#FF9800",
  },
  componentName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1565c0",
    flex: 1,
  },
  componentStatus: {
    fontSize: 11,
    color: "#FF9800",
    fontWeight: "500",
  },
  focused: {
    color: "#d84315",
  },
  noItems: {
    fontSize: 12,
    color: "#999",
    fontStyle: "italic",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 8,
  },
});
