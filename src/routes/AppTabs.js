import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";

import Inicial from "../screens/Inicial";
import Afeta from "../screens/Afeta";
import Acao from "../screens/Acao";
import Form from "../screens/Form";
import Integr from "../screens/Integr";

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route, navigation }) => ({
        headerShown: true,

        headerStyle: {
          backgroundColor: "#111111",
        },

        headerTintColor: "#FFFFFF",

        headerTitleStyle: {
          fontWeight: "700",
        },

        headerLeft: () => (
          <TouchableOpacity
            onPress={() => navigation.getParent()?.openDrawer()}
            style={{
              marginLeft: 16,
            }}
          >
            <Ionicons
              name="menu-outline"
              size={28}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        ),

        headerLeftContainerStyle: {
          paddingRight: 8,
        },

        tabBarStyle: {
          backgroundColor: "#111111",
          borderTopWidth: 0,
          height: 65,
          paddingBottom: 8,
          paddingTop: 6,
        },

        tabBarActiveTintColor: "#FFFFFF",
        tabBarInactiveTintColor: "#888888",

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarIcon: ({ color, size }) => {
          let iconName = "ellipse-outline";

          switch (route.name) {
            case "Inicial":
              iconName = "home-outline";
              break;

            case "Impacto":
              iconName = "earth-outline";
              break;

            case "Acao":
              iconName = "flash-outline";
              break;

            case "Formulario":
              iconName = "clipboard-outline";
              break;

            case "Integrantes":
              iconName = "people-outline";
              break;
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Inicial"
        component={Inicial}
        options={{
          title: "Início",
          tabBarLabel: "Início",
        }}
      />

      <Tab.Screen
        name="Impacto"
        component={Afeta}
        options={{
          title: "Impacto",
          tabBarLabel: "Impacto",
        }}
      />

      <Tab.Screen
        name="Acao"
        component={Acao}
        options={{
          title: "Ações",
          tabBarLabel: "Ações",
        }}
      />

      <Tab.Screen
        name="Formulario"
        component={Form}
        options={{
          title: "Formulário",
          tabBarLabel: "Formulário",
        }}
      />

      <Tab.Screen
        name="Integrantes"
        component={Integr}
        options={{
          title: "Sobre",
          tabBarLabel: "Sobre",
        }}
      />
    </Tab.Navigator>
  );
}