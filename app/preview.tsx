import { View, Text, Pressable, StyleSheet, Image } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Colors, FontSize, Spacing } from "../src/constants/theme";
import { ART_STYLES } from "../src/constants/styles";

export default function PreviewScreen() {
  const router = useRouter();
  const { photoUri, styleId } = useLocalSearchParams<{
    photoUri: string;
    styleId: string;
  }>();

  const style = ART_STYLES.find((s) => s.id === styleId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>{"<"} Back</Text>
        </Pressable>
        <Text style={styles.title}>Preview</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.frameContainer}>
        <View style={styles.polaroidFrame}>
          <Image source={{ uri: photoUri }} style={styles.photo} />
          <View style={styles.frameBottom}>
            <Text style={styles.frameBrand}>Kolorikooo</Text>
            {style && (
              <Text style={styles.frameStyle}>
                {style.emoji} {style.name}
              </Text>
            )}
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.secondaryButtonText}>Change Style</Text>
        </Pressable>
        <Pressable
          style={styles.printButton}
          onPress={() =>
            router.push({
              pathname: "/printing",
              params: { photoUri, styleId },
            })
          }
        >
          <Text style={styles.printButtonText}>Print</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  backText: {
    fontSize: FontSize.md,
    color: Colors.primary,
    fontWeight: "600",
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.text,
  },
  frameContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  polaroidFrame: {
    backgroundColor: Colors.white,
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
    borderRadius: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    width: "85%",
    aspectRatio: 0.75,
  },
  photo: {
    flex: 1,
    borderRadius: 2,
    backgroundColor: Colors.surface,
  },
  frameBottom: {
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  frameBrand: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.text,
  },
  frameStyle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingBottom: 40,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingVertical: Spacing.md,
    borderRadius: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  secondaryButtonText: {
    color: Colors.text,
    fontSize: FontSize.md,
    fontWeight: "600",
  },
  printButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: 30,
    alignItems: "center",
  },
  printButtonText: {
    color: Colors.white,
    fontSize: FontSize.md,
    fontWeight: "700",
  },
});
