import { useSelector, useDispatch } from "react-redux";
import { View, Text, FlatList, Button } from "react-native";
import { removeFromCart, clearCart } from "../../../Store/slices/cartSlice";

export default function Cart() {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {items.length === 0 ? (
        <Text>Giỏ hàng trống</Text>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={{ marginBottom: 10 }}>
                <Text>{item.name}</Text>
                <Text>${item.price}</Text>
                <Button title="Xóa" onPress={() => dispatch(removeFromCart(item.id))} />
              </View>
            )}
          />
          <Button title="Xóa hết giỏ hàng" onPress={() => dispatch(clearCart())} />
        </>
      )}
    </View>
  );
}
