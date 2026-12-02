import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../constants/colors";
import { Product } from "../src/data/offers";

type OfferCardProps = {
  product: Product;
  width?: number;
  onPress?: () => void;
};

export default function OfferCard({ product, width, onPress }: OfferCardProps) {
  const rating = product.rating ?? 0;

  return (
    <TouchableOpacity
      style={[styles.card, width ? { width } : { flex: 1 }]}
      activeOpacity={0.9}
      onPress={onPress}
    >
      <View style={styles.imageBox}>
        {product.image ? (
          <Image source={product.image} style={styles.image} />
        ) : (
          <Ionicons name="fast-food-outline" size={36} color={Colors.textLight} />
        )}
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {product.title}
      </Text>
      <Text style={styles.subtitle} numberOfLines={2}>
        {product.subtitle}
      </Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        {product.oldPrice !== undefined && (
          <Text style={styles.oldPrice}>${product.oldPrice.toFixed(2)}</Text>
        )}
        {product.discount && <Text style={styles.discount}>{product.discount}</Text>}
      </View>

      {product.rating !== undefined && (
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Ionicons
              key={n}
              name={n <= Math.round(rating) ? "star" : "star-outline"}
              size={10}
              color={Colors.star}
            />
          ))}
          <Text style={styles.reviews}>{product.reviews}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 16 },
  imageBox: {
    height: 110,
    borderRadius: 8,
    backgroundColor: Colors.inputBackground,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: 6,
  },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
  title: { fontSize: 12, fontWeight: "bold", color: Colors.text },
  subtitle: { fontSize: 10, color: Colors.textLight, marginTop: 2 },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 4,
  },
  price: { fontSize: 13, fontWeight: "bold", color: Colors.text },
  oldPrice: {
    fontSize: 10,
    color: Colors.textLight,
    textDecorationLine: "line-through",
  },
  discount: { fontSize: 10, color: Colors.primary, fontWeight: "600" },
  stars: { flexDirection: "row", alignItems: "center", gap: 1, marginTop: 4 },
  reviews: { fontSize: 9, color: Colors.textLight, marginLeft: 4 },
});