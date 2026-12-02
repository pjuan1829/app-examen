import React, { useState } from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";

type AuthInputProps = TextInputProps & {
  icon: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
};

export default function AuthInput({
  icon,
  isPassword = false,
  ...props
}: AuthInputProps) {
  const [hidden, setHidden] = useState(isPassword);

  return (
    <View style={styles.box}>
      <Ionicons name={icon} size={18} color={Colors.textLight} />
      <TextInput
        {...props}
        style={styles.input}
        placeholderTextColor={Colors.textLight}
        secureTextEntry={hidden}
        autoCapitalize="none"
      />
      {isPassword && (
        <TouchableOpacity onPress={() => setHidden(!hidden)}>
          <Ionicons
            name={hidden ? "eye-off-outline" : "eye-outline"}
            size={18}
            color={Colors.textLight}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.inputBackground,
    borderRadius: 6,
    paddingHorizontal: 12,
    marginBottom: 14,
    gap: 8,
  },
  input: { flex: 1, paddingVertical: 12, fontSize: 14, color: Colors.text },
});