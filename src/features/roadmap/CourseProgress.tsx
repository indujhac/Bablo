import ProgressBar from "@/components/ui/ProgressBar";
import { Colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

type ProgresscardProps = {
  progress: number;
};

export default function ProgressCard({ progress }: ProgresscardProps) {
  return (
    <View style={styles.container}>
      <View style={{ gap: 10 }}>
        <Text style={{ color: Colors.textSecondary }}>YOUR JOURNEY</Text>
        <Text style={{ fontSize: 20 }}>Let's start speaking!</Text>
        <Text style={{ color: Colors.textSecondary }}>Course Progress</Text>
        <ProgressBar progress={progress} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    gap: 10,
    backgroundColor: Colors.primaryLight,
    borderRadius: 20,
    marginTop: 20,
    padding: 10,
    paddingTop: 20,
    paddingBottom: 20,
    borderColor: Colors.primary,
  },
});
