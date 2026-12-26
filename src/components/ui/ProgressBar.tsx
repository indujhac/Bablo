import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

type ProgressBarProps = {
  progress: number;
};
export default function ProgressBar({ progress }: ProgressBarProps) {
  const safeProgress = Math.min(100, Math.max(0, progress));
  return (
    <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${safeProgress}%` }]} />
      </View>
      <Text style={{ color: Colors.primary }}>{progress} %</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flex: 1,
    height: 10,
    borderRadius: 999,
    backgroundColor: Colors.surface,
    width: "100%",
    overflow: "hidden",
  },
  fill: {
    borderRadius: 999,
    backgroundColor: Colors.primary,
    height: "100%",
  },
});
