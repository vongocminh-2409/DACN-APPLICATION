import { useDispatch, useSelector } from "react-redux";
import { View, Text, Button } from "react-native";
import { login, logout } from "../../../Store/slices/authSlice";

export default function Profile() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {user ? (
        <>
          <Text>Xin chào {user.username}</Text>
          <Button title="Đăng xuất" onPress={() => dispatch(logout())} />
        </>
      ) : (
        <Button title="Đăng nhập giả lập" onPress={() => dispatch(login({ username: "user1" }))} />
      )}
    </View>
  );
}
