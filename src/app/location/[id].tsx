import { Colors } from "@/constants/theme";
import lessons from "@/data/lessons";
import locations from "@/data/roadmap";
import { Stack, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function LocationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const location = locations.find((item) => item.id === id);

  const locationLessons = lessons
    .filter((lesson) => lesson.locationId === id)
    .sort((a, b) => a.order - b.order);

  if (!location) {
    return (
      <View>
        <Text>Location not found</Text>
      </View>
    );
  }

  return (
    <>
      <SafeAreaView edges={["top"]}>
        <ScrollView contentContainerStyle={styles.container}>
          <Stack.Screen options={{ headerShown: false }} />
          <Text style={styles.heading}>{location.name}</Text>
          <Text style={styles.description}>{location.description}</Text>

          {locationLessons.map((lesson, index) => (
            <Pressable
              key={lesson.id}
              style={[styles.card, index !== 0 && styles.locked]}
              disabled={index !== 0}
            >
              <Text style={styles.title}>{lesson.title}</Text>
              <Text style={styles.description}>{lesson.description}</Text>
              <Text>{lesson.estimatedMinutes} min</Text>
            </Pressable>
          ))}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 12,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.text,
  },
  description: {
    color: Colors.textSecondary,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: Colors.primaryLight,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.text,
  },
  locked: {
    opacity: 0.5,
  },
});
