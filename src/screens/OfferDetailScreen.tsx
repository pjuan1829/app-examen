import React from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
import { Product } from "../data/offers";

export default function OfferDetailScreen({ route, navigation }: any) {
  const insets = useSafeAreaInsets();
  // Recibe el producto desde HomeScreen
  const product: Product | undefined = route.params?.product;

  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={styles.description}>No se encontró la oferta.</Text>
      </View>
    );
  }

  const handleReserve = () => {
    Alert.alert("¡Listo!", "Tu oferta fue reservada con éxito.", [
      { text: "OK", onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Imagen */}
      <View style={styles.banner}>
        {product.image ? (
          <Image source={product.image} style={styles.bannerImage} />
        ) : (
          <Ionicons name="fast-food-outline" size={72} color={Colors.textLight} />
        )}
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 8 }]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={22} color={Colors.text} />
        </TouchableOpacity>
        {product.discount ? (
          <View style={[styles.badge, { top: insets.top + 8 }]}>
            <Text style={styles.badgeText}>{product.discount}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.body}>
        {product.restaurant ? (
          <Text style={styles.restaurant}>{product.restaurant.toUpperCase()}</Text>
        ) : null}
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.subtitle}>{product.subtitle}</Text>

        {product.rating !== undefined ? (
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Ionicons
                key={n}
                name={n <= Math.round(product.rating ?? 0) ? "star" : "star-outline"}
                size={14}
                color={Colors.star}
              />
            ))}
            <Text style={styles.reviews}>{product.reviews}</Text>
          </View>
        ) : null}

        {/* Precios */}
        <View style={styles.priceBox}>
          {product.oldPrice !== undefined ? (
            <View>
              <Text style={styles.priceLabel}>Precio normal</Text>
              <Text style={styles.oldPrice}>${product.oldPrice.toFixed(2)}</Text>
            </View>
          ) : null}
          <View style={styles.priceRight}>
            <Text style={styles.priceLabel}>Precio Food NearPTY</Text>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          </View>
        </View>

        {/* Descripción */}
        <Text style={styles.sectionTitle}>Descripción</Text>
        <Text style={styles.description}>
          {product.description ?? product.subtitle}
        </Text>

        {/* Disponibilidad */}
        <View style={styles.infoRow}>
          {product.until ? (
            <View style={styles.infoBox}>
              <Ionicons name="time-outline" size={22} color={Colors.primary} />
              <View>
                <Text style={styles.infoLabel}>DISPONIBLE HASTA</Text>
                <Text style={styles.infoValue}>{product.until}</Text>
              </View>
            </View>
          ) : null}
          {product.units !== undefined ? (
            <View style={styles.infoBox}>
              <Ionicons name="bag-handle-outline" size={22} color={Colors.primary} />
              <View>
                <Text style={styles.infoLabel}>DISPONIBLES</Text>
                <Text style={styles.infoValue}>{product.units} unidades</Text>
              </View>
            </View>
          ) : null}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleReserve}>
          <Text style={styles.buttonText}>RESERVAR OFERTA</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  banner: {
    height: 280,
    backgroundColor: Colors.inputBackground,
    alignItems: "center",
    justifyContent: "center",
  },
  bannerImage: { width: "100%", height: "100%", resizeMode: "cover" },
  backButton: {
    position: "absolute",
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    right: 16,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: { color: Colors.white, fontSize: 13, fontWeight: "bold" },
  body: { padding: 20 },
  restaurant: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.5,
    color: Colors.textLight,
  },
  title: { fontSize: 24, fontWeight: "bold", color: Colors.text, marginTop: 2 },
  subtitle: { fontSize: 14, color: Colors.textLight, marginTop: 4 },
  stars: { flexDirection: "row", alignItems: "center", gap: 2, marginTop: 8 },
  reviews: { fontSize: 12, color: Colors.textLight, marginLeft: 6 },
  priceBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
  },
  priceRight: { alignItems: "flex-end", flex: 1 },
  priceLabel: { fontSize: 12, color: Colors.textLight },
  oldPrice: {
    fontSize: 16,
    color: Colors.textLight,
    textDecorationLine: "line-through",
    marginTop: 4,
  },
  price: { fontSize: 28, fontWeight: "bold", color: Colors.primary },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: Colors.text,
    marginTop: 20,
    marginBottom: 6,
  },
  description: { fontSize: 14, color: Colors.textLight, lineHeight: 22 },
  infoRow: { flexDirection: "row", gap: 12, marginTop: 20 },
  infoBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 12,
  },
  infoLabel: { fontSize: 10, color: Colors.textLight, fontWeight: "600" },
  infoValue: { fontSize: 14, fontWeight: "bold", color: Colors.text },
  button: {
    marginTop: 24,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  buttonText: { color: Colors.white, fontSize: 16, fontWeight: "bold" },
});