import "react-native-gesture-handler";

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

import DrawerRoutes from "./src/routes/DrawerRoutes";

export default function App() {
  return (
    <>
      <StatusBar style="light" />

      <NavigationContainer>
        <DrawerRoutes />
      </NavigationContainer>
    </>
  );
}