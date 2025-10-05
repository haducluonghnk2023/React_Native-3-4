import { View, Text, Button } from "react-native";
import { useNavigation } from "expo-router";
import { DrawerNavigationProp } from "@react-navigation/drawer";

export default function HomeScreen() {
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Đây là màn hình Home</Text>
      <Button title="Mở Drawer" onPress={() => navigation.openDrawer()} />
    </View>
  );
}
