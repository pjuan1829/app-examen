import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";

const socials = [
  { name: "logo-google", color: Colors.google },
  { name: "logo-apple", color: Colors.text },
  { name: "logo-facebook", color: Colors.facebook },
] as const;

export default function SocialButtons() {
  return (
    <View>
      <Text style={styles.divider}>- OR Continue with -</Text>
      <View style={styles.row}>
        {socials.map((s) => (
          <View key={s.name} style={styles.circle}>
            <Ionicons name={s.name} size={22} color={s.color} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  divider: {
    textAlign: "center",
    color: Colors.textLight,
    fontSize: 12,
    marginVertical: 20,
  },
  row: { flexDirection: "row", justifyContent: "center", gap: 14 },
  circle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
});