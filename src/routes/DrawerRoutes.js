import React from "react";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";

import AppTabs from "./AppTabs";

const Drawer = createDrawerNavigator();

const menuItems = [
  {
    label: "Início",
    screen: "Inicial",
    icon: "home-outline",
  },
  {
    label: "Impacto",
    screen: "Impacto",
    icon: "earth-outline",
  },
  {
    label: "Ações",
    screen: "Acao",
    icon: "flash-outline",
  },
  {
    label: "Formulário",
    screen: "Formulario",
    icon: "clipboard-outline",
  },
  {
    label: "Sobre",
    screen: "Integrantes",
    icon: "people-outline",
  },
];

function CustomDrawerContent(props) {
  const { navigation } = props;

  function navigateToScreen(screen) {
    navigation.navigate("AppTabs", {
      screen: screen,
    });

    navigation.closeDrawer();
  }

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{
        flex: 1,
        backgroundColor: "#111111",
        paddingTop: 30,
      }}
    >

      {menuItems.map((item) => (
        <DrawerItem
          key={item.screen}
          label={item.label}
          labelStyle={{
            color: "#FFFFFF",
            fontSize: 15,
          }}
          icon={({ size }) => (
            <Ionicons
              name={item.icon}
              size={size}
              color="#FFFFFF"
            />
          )}
          onPress={() => navigateToScreen(item.screen)}
        />
      ))}
    </DrawerContentScrollView>
  );
}

export default function DrawerRoutes() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
        headerShown: false,

        drawerStyle: {
          backgroundColor: "#111111",
          width: 280,
        },

        drawerActiveTintColor: "#FFFFFF",
        drawerInactiveTintColor: "#AAAAAA",
      }}
    >
      <Drawer.Screen
        name="AppTabs"
        component={AppTabs}
      />
    </Drawer.Navigator>
  );
}