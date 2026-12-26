import { Colors } from "@/constants/theme";
import Feather from "@expo/vector-icons/Feather";
import { Tabs } from "expo-router";
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Learn",
          tabBarIcon: ({ focused }) => (
            <Feather
              name="map"
              size={24}
              color={focused ? Colors.primary : Colors.text}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="review"
        options={{
          title: "Review",
          tabBarIcon: ({ focused }) => (
            <Feather
              name="book-open"
              size={24}
              color={focused ? Colors.primary : Colors.text}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: "Progress",
          tabBarIcon: ({ focused }) => (
            <Feather
              name="bar-chart-2"
              size={24}
              color={focused ? Colors.primary : Colors.text}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <Feather
              name="user"
              size={24}
              color={focused ? Colors.primary : Colors.text}
            />
          ),
        }}
      />
    </Tabs>
  );
}
