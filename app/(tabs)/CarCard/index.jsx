import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, Image, Button, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../Store/slices/cartSlice";
import { getCarById } from "../../../API/carService";

export default function CarDetail() {
  const { id } = useLocalSearchParams();
  const [car, setCar] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    getCarById(id).then(setCar);
  }, [id]);

  if (!car) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: car.image }} style={styles.image} />
      <Text style={styles.name}>{car.name}</Text>
      <Text style={styles.desc}>{car.description}</Text>
      <Text style={styles.price}>${car.price}</Text>
      <Button title="Thêm vào giỏ" onPress={() => dispatch(addToCart(car))} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  image: { width: "100%", height: 200, borderRadius: 10 },
  name: { fontSize: 24, fontWeight: "bold", marginVertical: 10 },
  desc: { fontSize: 16, marginBottom: 10 },
  price: { fontSize: 20, color: "green", marginBottom: 20 },
});
