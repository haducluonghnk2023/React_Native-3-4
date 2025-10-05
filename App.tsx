import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "./app/HomeScreen";
import NotificationsScreen from "./app/NotificationsScreen";

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerTitleAlign: "center",
          drawerType: "front", // menu trượt từ trái
        }}
      >
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Trang chủ" }}
        />
        <Drawer.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{ title: "Thông báo" }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
