import { Colors } from "@/constants/theme";
import { Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <>
      <View style={styles.header}>
        <View style={{ flex: 1, gap: 10 }}>
          <Text style={styles.heading}>Lingola</Text>
          <Text>Spanish A1 Beginner</Text>
        </View>
        <Image
          source={require("../../../assets/images/hamster-welcome.png")}
          style={styles.image}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 70,
    height: 70,
    borderRadius: 16,
  },
  header: {
    flexDirection: "row",
    marginTop: 20,
    marginLeft: 20,
    marginRight: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontWeight: 500,
    fontSize: 24,
  },
  tagline: {
    color: Colors.textSecondary,
  },
});
