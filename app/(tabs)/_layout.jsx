import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/Colors";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import AnimatedTabBarIcon from "../../components/Animation/AnimationTabar";

const TabArr = [
  {
    route: "Home/index",
    label: "Trang chủ",
    type: Ionicons,
    activeIcon: "home",
    inActiveIcon: "home-outline",
  },
  {
    route: "CarCard/index",
    label: "Thông báo ",
    type: Ionicons,
    activeIcon: "pricetag",
    inActiveIcon: "pricetag-outline",
  },
  {
    route: "favorites/index",
    label: "Yêu thích",
    type: Ionicons,
    activeIcon: "heart",
    inActiveIcon: "heart",
    isCustom: true,
  },
  {
    route: "Cart/index",
    label: "Giỏ hàng",
    type: Ionicons,
    activeIcon: "ticket",
    inActiveIcon: "ticket-outline",
  },

  {
    route: "Profile/index",
    label: "Tài khoản",
    type: Ionicons,
    activeIcon: "person",
    inActiveIcon: "person-outline",
  },
];

const CustomTabBarButton = ({ children, onPress }) => (
  <TouchableOpacity style={styles.customButtonContainer} onPress={onPress}>
    <View style={styles.customButton}>{children}</View>
  </TouchableOpacity>
);

export default function TabsLayout() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.text,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
          headerShown: false,
        }}
      >
        {TabArr.map((item, index) => {
          if (item.isCustom) {
            return (
              <Tabs.Screen
                key={`custom-${item.route}`}
                name={item.route}
                options={{
                  tabBarLabel: () => null,
                  tabBarButton: (props) => <CustomTabBarButton {...props} />,
                  tabBarIcon: () => (
                    <Ionicons
                      name={item.activeIcon}
                      size={32}
                      color={Colors.white}
                    />
                  ),
                }}
              />
            );
          } else {
            return (
              <Tabs.Screen
                key={`tab-${item.route}`}
                name={item.route}
                options={{
                  title: item.label,
                  tabBarIcon: ({ color, size, focused }) => (
                    <AnimatedTabBarIcon
                      focused={focused}
                      color={color}
                      size={size}
                      activeIcon={item.activeIcon}
                      inActiveIcon={item.inActiveIcon}
                      IconComponent={item.type}
                    />
                  ),
                }}
              />
            );
          }
        })}
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2a6ee4ff",
  },
  tabBar: {
    backgroundColor: Colors.white,
    position: "absolute",
    left: 20,
    right: 20,
    borderRadius: 15,
    height: 70,
    borderTopWidth: 0,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: "500",
    marginTop: -5,
  },
  customButtonContainer: {
    top: -20,
    justifyContent: "center",
    alignItems: "center",
  },
  customButton: {
    width: 60,
    height: 60,
    borderRadius: 35,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
});
