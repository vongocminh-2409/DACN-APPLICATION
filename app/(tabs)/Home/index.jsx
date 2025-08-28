import { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import { router } from "expo-router";
import CarCard from "../../../components/Home/CarCard";
import { getCars } from "../../../API/carService";

export default function Home() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    getCars().then(setCars);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <FlatList
        data={cars}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CarCard car={item} onPress={() => router.push(`/car/${item.id}`)} />
        )}
      />
    </View>
  );
}
