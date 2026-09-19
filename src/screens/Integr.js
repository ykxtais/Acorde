import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
  Image,
} from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";

export default function Integr() {
  const abrirGithub = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View style={styles.imgLado}>
          <View style={styles.imgAlinha}>
            <FontAwesome
              name="github"
              size={45}
              color="#FFFFFF"
            />

            <Pressable
              onPress={() =>
                abrirGithub("https://github.com/ykxaki")
              }
            >
              <Text style={styles.githubLink}>
                GitHub
              </Text>
            </Pressable>
          </View>

          <View style={styles.imgAlinha}>
            <FontAwesome
              name="github"
              size={45}
              color="#FFFFFF"
            />

            <Pressable
              onPress={() =>
                abrirGithub("https://github.com/Irissuu")
              }
            >
              <Text style={styles.githubLink}>
                GitHub
              </Text>
            </Pressable>
          </View>
        </View>

        <Image
          source={require("../../img/div.jpg")}
          style={styles.divisoria}
        />

        <View style={styles.centralizado}>
          <Text style={styles.textoEquipe}>
            Somos a equipe por trás do projeto Acorde, explicamos
            como o sistema atual manipula a sociedade, explora a mão
            de obra e destrói o planeta por lucro, transfere a
            responsabilidade para a população e manipula a narrativa
            para manter seus interesses intactos.
          </Text>
        </View>
      </ScrollView>

      <Image
        source={require("../../img/flores.jpg")}
        style={styles.imgFlores}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  scrollContent: {
    paddingBottom: 200,
  },

  imgLado: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    paddingTop: 60,
  },

  imgAlinha: {
    alignItems: "center",
  },

  githubLink: {
    color: "#7e59c2",
    marginTop: 8,
    fontSize: 16,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },

  divisoria: {
    width: "100%",
    height: 30,
    resizeMode: "cover",
    marginVertical: 30,
  },

  centralizado: {
    alignItems: "center",
    paddingHorizontal: 30,
  },

  textoEquipe: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },

  imgFlores: {
    width: 420,
    height: 200,
    resizeMode: "cover",
  },
});