import { useState, useRef } from "react";
import { View, Text, Pressable, StyleSheet, Image } from "react-native";
import { CameraView, useCameraPermissions, CameraType } from "expo-camera";
import { useRouter } from "expo-router";
import { Colors, FontSize, Spacing } from "../src/constants/theme";

export default function CameraScreen() {
  const router = useRouter();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("front");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>
          We need camera access to take your photo
        </Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current || !cameraReady) return;
    const photo = await cameraRef.current.takePictureAsync({
      quality: 0.8,
      skipProcessing: false,
    });
    if (photo) {
      setPhotoUri(photo.uri);
    }
  };

  const retake = () => setPhotoUri(null);

  const confirmPhoto = () => {
    if (photoUri) {
      router.push({
        pathname: "/style-select",
        params: { photoUri },
      });
    }
  };

  const toggleFacing = () => {
    setCameraReady(false);
    setFacing((prev) => (prev === "front" ? "back" : "front"));
  };

  if (photoUri) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photoUri }} style={styles.preview} />
        <View style={styles.bottomBar}>
          <Pressable style={styles.secondaryButton} onPress={retake}>
            <Text style={styles.secondaryButtonText}>Retake</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={confirmPhoto}>
            <Text style={styles.buttonText}>Use Photo</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing={facing}
          onCameraReady={() => setCameraReady(true)}
        />
        <View style={styles.topBar}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>{"<"} Back</Text>
          </Pressable>
          <Pressable style={styles.flipButton} onPress={toggleFacing}>
            <Text style={styles.flipButtonText}>Flip</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.bottomBar}>
        <Pressable style={styles.captureButton} onPress={takePhoto}>
          <View style={styles.captureButtonInner} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  cameraContainer: {
    flex: 1,
    position: "relative",
  },
  camera: {
    flex: 1,
  },
  preview: {
    flex: 1,
    resizeMode: "contain",
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingHorizontal: Spacing.lg,
    zIndex: 1,
  },
  backButton: {
    padding: Spacing.sm,
  },
  backButtonText: {
    color: Colors.white,
    fontSize: FontSize.md,
    fontWeight: "600",
  },
  flipButton: {
    padding: Spacing.sm,
    backgroundColor: Colors.overlay,
    borderRadius: 20,
    paddingHorizontal: Spacing.md,
  },
  flipButtonText: {
    color: Colors.white,
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  bottomBar: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: Spacing.lg,
    paddingBottom: 40,
    gap: Spacing.md,
    backgroundColor: Colors.black,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  captureButtonInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.white,
    borderWidth: 3,
    borderColor: Colors.black,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: 30,
  },
  buttonText: {
    color: Colors.white,
    fontSize: FontSize.lg,
    fontWeight: "700",
  },
  secondaryButton: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: 30,
  },
  secondaryButtonText: {
    color: Colors.text,
    fontSize: FontSize.lg,
    fontWeight: "600",
  },
  permissionText: {
    color: Colors.text,
    fontSize: FontSize.lg,
    textAlign: "center",
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
});
