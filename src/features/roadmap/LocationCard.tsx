import { Colors } from "@/constants/theme";
import { Location } from "@/types/Location";
import Feather from "@expo/vector-icons/Feather";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
type LocationCardProps = {
  location: Location;
  isLeft: boolean;
  onPress: () => void;
};

export default function LocationCard({
  location,
  onPress,
  isLeft,
}: LocationCardProps) {
  const isLocked = location.status === "locked";
  return (
    <View
      style={[styles.card, { flexDirection: isLeft ? "row" : "row-reverse" }]}
    >
      <Pressable key={location.id} disabled={isLocked} onPress={onPress}>
        <Image
          source={location.image}
          style={[styles.image, { opacity: isLocked ? 0.45 : 1 }]}
        />
      </Pressable>
      <View
        style={{
          flex: 1,
          gap: 5,
          alignItems: isLeft ? "flex-start" : "flex-end",
        }}
      >
        <Text style={styles.heading}>{location.name}</Text>
        <Text
          style={{
            color: isLocked ? Colors.textSecondary : Colors.text,
            textAlign: isLeft ? "left" : "right",
          }}
        >
          {location.description}
        </Text>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <Feather
            name={isLocked ? "lock" : "play-circle"}
            size={18}
            color={isLocked ? Colors.textSecondary : Colors.primary}
          />
          <Text
            style={
              !isLocked
                ? styles.lessons
                : { color: Colors.textSecondary, fontSize: 14 }
            }
          >
            {isLocked
              ? "Locked"
              : `${location.completedLessons}/${location.totalLessons} lessons`}
          </Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    gap: 10,
    borderRadius: 20,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  cardContent: {
    gap: 5,
    flex: 1,
  },
  heading: {
    fontSize: 20,
    fontWeight: "500",
  },

  lessons: {
    color: Colors.primary,
    fontSize: 16,
  },

  image: {
    width: 160,
    height: 140,
  },
});
