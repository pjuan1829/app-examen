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
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
import AuthInput from "../../components/AuthInput";
import SocialButtons from "../../components/SocialButtons";

export default function SignUpScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleCreateAccount = () => {
    if (!email || !password || !confirm) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }
    if (password !== confirm) {
      Alert.alert("Error", "Las contraseñas no coinciden");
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
        <Text style={styles.title}>REGISTRESE</Text>

        <AuthInput
          icon="person-outline"
          placeholder="Username or Email"
          value={email}
          onChangeText={setEmail}
        />
        <AuthInput
          icon="lock-closed-outline"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          isPassword
        />
        <AuthInput
          icon="lock-closed-outline"
          placeholder="Confirm Password"
          value={confirm}
          onChangeText={setConfirm}
          isPassword
        />

        <Text style={styles.legal}>
          Al hacer clic en el botón Registrarse, aceptas la oferta pública
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleCreateAccount}>
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        {/* Registro de empresas: por ahora solo visual, sin funcionalidad */}
        <TouchableOpacity
          style={styles.businessButton}
          onPress={() => {
            // Pendiente: flujo de registro para locales
          }}
        >
          <Ionicons name="storefront-outline" size={18} color={Colors.primary} />
          <Text style={styles.businessText}>Registrarme como empresa</Text>
        </TouchableOpacity>

        <SocialButtons />

        <Text style={styles.footer}>
          Ya tengo una cuenta{" "}
          <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
            Login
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
    fontSize: 16,
    color: Colors.text,
    textAlign: "center",
    marginBottom: 20,
  },
  legal: {
    fontSize: 10,
    color: Colors.textLight,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 4,
    padding: 14,
    alignItems: "center",
  },
  buttonText: { color: Colors.white, fontSize: 15, fontWeight: "600" },
  businessButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 4,
    padding: 12,
    marginTop: 12,
  },
  businessText: { color: Colors.primary, fontSize: 14, fontWeight: "600" },
  footer: {
    textAlign: "center",
    color: Colors.textLight,
    fontSize: 12,
    marginTop: 24,
  },
  link: { color: Colors.primary, textDecorationLine: "underline", fontWeight: "600" },
});