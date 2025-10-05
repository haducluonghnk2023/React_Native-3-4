import { Drawer } from "expo-router/drawer";
import React from "react";

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{ title: "Trang chủ" }} />
      <Drawer.Screen
        name="HomeScreen"
        options={{ title: "Danh sách sản phẩm" }}
      />
      <Drawer.Screen
        name="DetailsScreen"
        options={{ title: "Chi tiết sản phẩm" }}
      />
      <Drawer.Screen
        name="NotificationsScreen"
        options={{ title: "Thông báo" }}
      />
    </Drawer>
  );
}
