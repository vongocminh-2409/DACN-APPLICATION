import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function CarCard({ car, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={{ uri: car.image }} style={styles.image} />
      <Text style={styles.name}>{car.name}</Text>
      <Text style={styles.price}>${car.price}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { margin: 10, padding: 10, backgroundColor: "#fff", borderRadius: 10, elevation: 3 },
  image: { width: "100%", height: 150, borderRadius: 10 },
  name: { fontSize: 18, fontWeight: "bold", marginTop: 5 },
  price: { fontSize: 16, color: "green" },
});
