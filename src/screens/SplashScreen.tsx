import React, { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";
import { Colors } from "../../constants/colors";

export default function SplashScreen({ navigation }: any) {
  // Muestra el logo y pasa al Login
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace("Login"), 2500);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Puntos de carga */}
      <View style={styles.dots}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: { width: 300, height: 120 },
  dots: {
    position: "absolute",
    top: "73%",
    flexDirection: "row",
    gap: 4,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.border,
  },
});