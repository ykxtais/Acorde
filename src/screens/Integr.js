import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Integr() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Sobre</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111111",
  },

  text: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
});