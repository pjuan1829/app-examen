import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
import OfferCard from "../../components/OfferCard";
import {
  categories,
  featuredProducts,
  moreProducts,
  Product,
  specialProducts,
} from "../data/offers";

const H_PADDING = 16;
const GAP = 12;

export default function HomeScreen({ navigation }: any) {
  const { width } = useWindowDimensions();

  // Ancho de cada tarjeta según el número de columnas
  const columnWidth = (columns: number) =>
    (width - H_PADDING * 2 - GAP * (columns - 1)) / columns;

  // Abre el detalle del producto tocado
  const openDetail = (product: Product) =>
    navigation.navigate("OfferDetail", { product });

  const header = (
    <View>
      {/* Buscador */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={16} color={Colors.textLight} />
        <TextInput
          placeholder="Search any Product..."
          placeholderTextColor={Colors.textLight}
          style={styles.searchInput}
        />
        <Ionicons name="mic-outline" size={16} color={Colors.textLight} />
      </View>

      {/* All Featured + Sort + Filter */}
      <View style={styles.featuredRow}>
        <Text style={styles.sectionTitle}>All Featured</Text>
        <View style={styles.actions}>
          <View style={styles.actionButton}>
            <Text style={styles.actionText}>Sort</Text>
            <Ionicons name="swap-vertical-outline" size={12} color={Colors.text} />
          </View>
          <View style={styles.actionButton}>
            <Text style={styles.actionText}>Filter</Text>
            <Ionicons name="filter-outline" size={12} color={Colors.text} />
          </View>
        </View>
      </View>

      {/* Categorías */}
      <View style={styles.categories}>
        {categories.map((cat) => (
          <View key={cat.id} style={styles.category}>
            <View style={styles.categoryCircle}>
              <Ionicons name={cat.icon} size={22} color={Colors.primary} />
            </View>
            <Text style={styles.categoryText}>{cat.name}</Text>
          </View>
        ))}
      </View>

      {/* Banner promocional */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>30-50% OFF</Text>
        <Text style={styles.bannerText}>Ahora en tus locales favoritos</Text>
        <View style={styles.bannerButton}>
          <Text style={styles.bannerButtonText}>Shop Now →</Text>
        </View>
      </View>
      <View style={styles.dots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      {/* Oferta del día */}
      <View style={styles.dayOffer}>
        <View>
          <Text style={styles.dayOfferTitle}>Oferta del día</Text>
          <View style={styles.timer}>
            <Ionicons name="time-outline" size={11} color={Colors.white} />
            <Text style={styles.timerText}>10h 55m 20s remaining</Text>
          </View>
        </View>
        <View style={styles.viewAll}>
          <Text style={styles.viewAllText}>View all →</Text>
        </View>
      </View>
    </View>
  );

  const footer = (
    <View>
      {/* Ofertas especiales */}
      <View style={styles.specialHeader}>
        <Ionicons name="pricetag" size={30} color={Colors.primary} />
        <View style={styles.specialInfo}>
          <Text style={styles.specialTitle}>Ofertas especiales</Text>
          <Text style={styles.specialText}>
            Nos aseguramos de que obtengas la oferta que necesitas al mejor precio
          </Text>
        </View>
        <Ionicons name="heart-outline" size={20} color={Colors.text} />
      </View>

      <View style={styles.grid}>
        {specialProducts.map((p) => (
          <OfferCard
            key={p.id}
            product={p}
            width={columnWidth(2)}
            onPress={() => openDetail(p)}
          />
        ))}
      </View>
      <View style={styles.grid}>
        {moreProducts.map((p) => (
          <OfferCard
            key={p.id}
            product={p}
            width={columnWidth(3)}
            onPress={() => openDetail(p)}
          />
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Encabezado */}
      <View style={styles.topBar}>
        <Ionicons name="menu-outline" size={24} color={Colors.text} />
        <Image
          source={require("../../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.topRight}>
          <Ionicons name="person-circle" size={30} color={Colors.primary} />
          <Ionicons name="settings-outline" size={16} color={Colors.text} />
        </View>
      </View>

      {/* Lista de productos en 2 columnas */}
      <FlatList
        data={featuredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: GAP }}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <OfferCard product={item} onPress={() => openDetail(item)} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: H_PADDING,
    paddingVertical: 6,
  },
  logo: { width: 120, height: 44 },
  topRight: { alignItems: "center" },
  listContent: { paddingHorizontal: H_PADDING, paddingBottom: 24 },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 12, color: Colors.text },
  featuredRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
  },
  sectionTitle: { fontSize: 15, fontWeight: "bold", color: Colors.text },
  actions: { flexDirection: "row", gap: 8 },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  actionText: { fontSize: 11, color: Colors.text },
  categories: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  category: { alignItems: "center", width: 72 },
  categoryCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.inputBackground,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryText: {
    fontSize: 9,
    color: Colors.text,
    marginTop: 4,
    textAlign: "center",
  },
  banner: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    padding: 18,
    marginTop: 16,
  },
  bannerTitle: { color: Colors.white, fontSize: 24, fontWeight: "bold" },
  bannerText: { color: Colors.white, fontSize: 12, marginTop: 2 },
  bannerButton: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: Colors.white,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: 10,
  },
  bannerButtonText: { color: Colors.white, fontSize: 11, fontWeight: "600" },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.border,
  },
  dotActive: { backgroundColor: Colors.primary },
  dayOffer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.info,
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    marginBottom: 16,
  },
  dayOfferTitle: { color: Colors.white, fontSize: 13, fontWeight: "bold" },
  timer: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
  timerText: { color: Colors.white, fontSize: 10 },
  viewAll: {
    borderWidth: 1,
    borderColor: Colors.white,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  viewAllText: { color: Colors.white, fontSize: 10, fontWeight: "600" },
  specialHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 8,
  },
  specialInfo: { flex: 1 },
  specialTitle: { fontSize: 13, fontWeight: "bold", color: Colors.text },
  specialText: { fontSize: 9, color: Colors.textLight, marginTop: 2 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: GAP,
    marginTop: 8,
  },
});