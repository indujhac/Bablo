import { Colors } from "@/constants/theme";
import locations from "@/data/roadmap";
import ProgressCard from "@/features/roadmap/CourseProgress";
import LocationCard from "@/features/roadmap/LocationCard";
import PathConnector from "@/features/roadmap/PathConnector";
import RoadmapHeader from "@/features/roadmap/RoadmapHeader";
import { router } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  const save = () => {
    //placeholder
  };
  const Totallessons = locations.reduce(
    (total, item) => total + item.totalLessons,
    0,
  );
  const completedLessons = locations.reduce(
    (total, item) => total + item.completedLessons,
    0,
  );
  const progress =
    Totallessons > 0 ? Math.round((completedLessons / Totallessons) * 100) : 0;
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <RoadmapHeader />
      <ScrollView
        style={{ flex: 1, alignSelf: "stretch" }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingVertical: 16,
          gap: 12,
        }}
      >
        <ProgressCard progress={progress} />
        {locations.map((item, index) => {
          const isLeft = index % 2 === 0;
          return (
            <View key={item.id}>
              <LocationCard
                location={item}
                isLeft={isLeft}
                onPress={() => {
                  router.push({
                    pathname: "/location/[id]",
                    params: { id: item.id },
                  });
                }}
              />
              {index < locations.length - 1 && (
                <PathConnector isLeft={isLeft} />
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
