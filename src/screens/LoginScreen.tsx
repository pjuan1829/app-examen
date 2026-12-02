import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../constants/colors";
import AuthInput from "../../components/AuthInput";
import SocialButtons from "../../components/SocialButtons";

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }
    navigation.navigate("Home", { email });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require("../../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Inicio</Text>

        <AuthInput
          icon="person-outline"
          placeholder="Username or Email"
          value={email}
          onChangeText={setEmail}
        />
        <Text style={styles.label}>Contraseña</Text>
        <AuthInput
          icon="lock-closed-outline"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          isPassword
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <SocialButtons />

        <Text style={styles.footer}>
          Crear una cuenta{" "}
          <Text style={styles.link} onPress={() => navigation.navigate("SignUp")}>
            Sign Up
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flexGrow: 1, justifyContent: "center", padding: 24 },
  logo: { width: 200, height: 100, alignSelf: "center", marginBottom: 8 },
  title: {
    fontSize: 20,
    color: Colors.text,
    textAlign: "center",
    marginBottom: 20,
  },
  label: { fontSize: 11, color: Colors.textLight, textAlign: "center", marginBottom: 4 },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 4,
    padding: 14,
    alignItems: "center",
    marginTop: 40,
  },
  buttonText: { color: Colors.white, fontSize: 16, fontWeight: "600" },
  footer: {
    textAlign: "center",
    color: Colors.textLight,
    fontSize: 12,
    marginTop: 24,
  },
  link: { color: Colors.primary, textDecorationLine: "underline", fontWeight: "600" },
});