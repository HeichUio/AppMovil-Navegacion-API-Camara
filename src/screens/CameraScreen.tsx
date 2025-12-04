import React, { useRef, useState } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");
  const cameraRef = useRef<any>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  // Esperando permisos
  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Cargando permisos...</Text>
      </View>
    );
  }

  // No tiene permiso
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>No hay permiso para usar la cámara</Text>

        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Dar permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Función para tomar foto
  const takePhoto = async () =>
{
    if (!cameraRef.current) return;

    const photo = await cameraRef.current.takePictureAsync();
    setPhotoUri(photo.uri);
  };

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
        onCameraReady={() => console.log("Cámara lista")}
      />

      {/* Botones de control */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.flipButton}
          onPress={() => setFacing(facing === "back" ? "front" : "back")}
        >
          <Text style={styles.flipText}>Cambiar cámara</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.captureButton} onPress={takePhoto}>
          <Text style={styles.captureText}>📸 Tomar foto</Text>
        </TouchableOpacity>
      </View>

      {/* Mostrar la foto tomada */}
      {photoUri && (
        <View style={styles.previewBox}>
          <Text style={styles.previewText}>Foto tomada:</Text>
          <Image source={{ uri: photoUri }} style={styles.preview} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  camera: {
    height: 450,
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
  },
  controls: {
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  flipButton: {
    backgroundColor: "#444",
    padding: 10,
    borderRadius: 8,
  },
  flipText: { color: "white" },
  captureButton: {
    backgroundColor: "#007AFF",
    padding: 12,
    borderRadius: 8,
  },
  captureText: { color: "white", fontSize: 16 },
  previewBox: {
    marginTop: 20,
    alignItems: "center",
  },
  previewText: { fontSize: 18, marginBottom: 10 },
  preview: {
    width: 250,
    height: 250,
    borderRadius: 12,
  },
});
