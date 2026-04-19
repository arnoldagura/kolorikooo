import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Colors, FontSize, Spacing } from "../src/constants/theme";
import { ART_STYLES } from "../src/constants/styles";
import { applyStyle } from "../src/utils/transforms";

export default function StyleSelectScreen() {
  const router = useRouter();
  const { photoUri } = useLocalSearchParams<{ photoUri: string }>();
  const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirm = async () => {
    if (!selectedStyleId || !photoUri) return;

    setIsProcessing(true);
    try {
      const transformedUri = await applyStyle(photoUri, selectedStyleId);
      router.push({
        pathname: "/preview",
        params: { photoUri: transformedUri, styleId: selectedStyleId },
      });
    } catch {
      setIsProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>{"<"} Back</Text>
        </Pressable>
        <Text style={styles.title}>Choose a Style</Text>
        <View style={{ width: 60 }} />
      </View>

      <Image source={{ uri: photoUri }} style={styles.photoPreview} />

      <View style={styles.stylesContainer}>
        {ART_STYLES.map((style) => (
          <Pressable
            key={style.id}
            style={[
              styles.styleCard,
              selectedStyleId === style.id && styles.styleCardSelected,
            ]}
            onPress={() => setSelectedStyleId(style.id)}
          >
            <Text style={styles.styleEmoji}>{style.emoji}</Text>
            <Text
              style={[
                styles.styleName,
                selectedStyleId === style.id && styles.styleNameSelected,
              ]}
            >
              {style.name}
            </Text>
            <Text style={styles.styleDesc}>{style.description}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={[styles.confirmButton, !selectedStyleId && styles.buttonDisabled]}
        onPress={handleConfirm}
        disabled={!selectedStyleId || isProcessing}
      >
        {isProcessing ? (
          <ActivityIndicator color={Colors.white} />
        ) : (
          <Text style={styles.confirmText}>Apply Style</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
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
  photoPreview: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    backgroundColor: Colors.surface,
  },
  stylesContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  styleCard: {
    flex: 1,
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: "transparent",
  },
  styleCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: "#FFF0F0",
  },
  styleEmoji: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  styleName: {
    fontSize: FontSize.sm,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 2,
  },
  styleNameSelected: {
    color: Colors.primary,
  },
  styleDesc: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: "center",
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    marginHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 30,
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 40,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  confirmText: {
    color: Colors.white,
    fontSize: FontSize.lg,
    fontWeight: "700",
  },
});
