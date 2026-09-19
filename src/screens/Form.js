import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
} from "react-native";

export default function Form() {
  const [resposta, setResposta] = useState(false);

  const [respostas, setRespostas] = useState({
    trabalho: null,
    proposito: null,
    celular: null,
  });

  const reiniciarFormulario = () => {
    setRespostas({
      trabalho: null,
      proposito: null,
      celular: null,
    });

    setResposta(false);
  };

  const enviarFormulario = () => {
    if (
      respostas.trabalho &&
      respostas.proposito &&
      respostas.celular
    ) {
      setResposta(true);
    }
  };

  const selecionar = (campo, valor) => {
    setRespostas({
      ...respostas,
      [campo]: valor,
    });

    setResposta(false);
  };

  const corOpcao = (campo, valor) =>
    respostas[campo] === valor
      ? styles.opcaoSelecionada
      : styles.opcao;

  const perguntasRespondidas = Object.values(respostas).filter(
    (resposta) => resposta !== null
  ).length;

  const progresso = perguntasRespondidas / 3;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >
      {/* Título */}
      <Text style={styles.titulo}>
        Formulário de Eficiência
      </Text>

      {/* Imagem */}
      <Image
        source={require("../../img/lbar.jpg")}
        style={styles.imgBpm}
      />

      {/* Subtítulo */}
      <Text style={styles.subtitulo}>
        "aqui medimos o quanto você contribui com o sistema!"
      </Text>

      {/* Barra de progresso */}
      <View style={styles.progressoContainer}>
        <View style={styles.progressoFundo}>
          <View
            style={[
              styles.progresso,
              {
                width: `${progresso * 100}%`,
              },
            ]}
          />
        </View>

        <Text style={styles.progressoTexto}>
          {perguntasRespondidas} de 3 perguntas respondidas
        </Text>
      </View>

      {/* Pergunta 1 */}
      <View style={styles.perguntaContainer}>
        <Text style={styles.numero}>01</Text>

        <Text style={styles.pergunta}>
          Quantas horas trabalha?
        </Text>

        <Pressable
          style={corOpcao("trabalho", "8")}
          onPress={() => selecionar("trabalho", "8")}
        >
          <Text style={styles.textoOpcao}>
            6 a 8 horas, como um ser humano normal
          </Text>
        </Pressable>

        <Pressable
          style={corOpcao("trabalho", "10")}
          onPress={() => selecionar("trabalho", "10")}
        >
          <Text style={styles.textoOpcao}>
            10 horas, sempre ocupado
          </Text>
        </Pressable>

        <Pressable
          style={corOpcao("trabalho", "naosei")}
          onPress={() => selecionar("trabalho", "naosei")}
        >
          <Text style={styles.textoOpcao}>
            Não conto mais
          </Text>
        </Pressable>
      </View>

      {/* Pergunta 2 */}
      <View style={styles.perguntaContainer}>
        <Text style={styles.numero}>02</Text>

        <Text style={styles.pergunta}>
          Você sente que seu trabalho tem um propósito pessoal?
        </Text>

        <Pressable
          style={corOpcao("proposito", "sim")}
          onPress={() => selecionar("proposito", "sim")}
        >
          <Text style={styles.textoOpcao}>
            Claro, estou construindo algo
          </Text>
        </Pressable>

        <Pressable
          style={corOpcao("proposito", "mais")}
          onPress={() => selecionar("proposito", "mais")}
        >
          <Text style={styles.textoOpcao}>
            Mais ou menos, não tenho escolha
          </Text>
        </Pressable>

        <Pressable
          style={corOpcao("proposito", "naotem")}
          onPress={() => selecionar("proposito", "naotem")}
        >
          <Text style={styles.textoOpcao}>
            Não vejo propósito, não existe
          </Text>
        </Pressable>
      </View>

      {/* Pergunta 3 */}
      <View style={styles.perguntaContainer}>
        <Text style={styles.numero}>03</Text>

        <Text style={styles.pergunta}>
          Quantas vezes olhou para o celular hoje?
        </Text>

        <Pressable
          style={corOpcao("celular", "diversas")}
          onPress={() => selecionar("celular", "diversas")}
        >
          <Text style={styles.textoOpcao}>
            Algumas vezes
          </Text>
        </Pressable>

        <Pressable
          style={corOpcao("celular", "semideia")}
          onPress={() => selecionar("celular", "semideia")}
        >
          <Text style={styles.textoOpcao}>
            Não tenho ideia
          </Text>
        </Pressable>

        <Pressable
          style={corOpcao("celular", "algumas")}
          onPress={() => selecionar("celular", "algumas")}
        >
          <Text style={styles.textoOpcao}>
            Diversas vezes
          </Text>
        </Pressable>
      </View>

      {/* Botões */}
      <View style={styles.botoesContainer}>
        <Pressable
          style={styles.btnEnviar}
          onPress={enviarFormulario}
        >
          <Text style={styles.textoBtn}>
            Enviar
          </Text>
        </Pressable>

        <Pressable
          style={styles.btnReiniciar}
          onPress={reiniciarFormulario}
        >
          <Text style={styles.textoBtn}>
            Reiniciar
          </Text>
        </Pressable>
      </View>

      {/* Resultado */}
      {resposta && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTitulo}>
            O sistema está funcionando perfeitamente!
          </Text>
        </View>
      )}

      {/* Imagem final */}
      <Image
        source={require("../../img/div2.jpg")}
        style={styles.imgBorbo}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  conteudo: {
    padding: 20,
    paddingBottom: 10,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 15,
  },

  imgBpm: {
    width: "100%",
    height: 180,
    borderRadius: 4,
    marginBottom: 15,
    resizeMode: "cover",
  },

  subtitulo: {
    fontStyle: "italic",
    color: "#ccc",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 25,
  },

  progressoContainer: {
    marginBottom: 25,
  },

  progressoFundo: {
    width: "100%",
    height: 8,
    backgroundColor: "#2a2a2a",
    borderRadius: 10,
    overflow: "hidden",
  },

  progresso: {
    height: "100%",
    backgroundColor: "#7e59c2",
    borderRadius: 10,
  },

  progressoTexto: {
    color: "#999",
    fontSize: 12,
    textAlign: "right",
    marginTop: 6,
  },

  perguntaContainer: {
    marginBottom: 28,
  },

  numero: {
    color: "#7e59c2",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 5,
  },

  pergunta: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    lineHeight: 23,
    marginBottom: 10,
  },

  opcao: {
    backgroundColor: "#222",
    borderWidth: 1,
    borderColor: "#444",
    paddingVertical: 15,
    paddingHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
  },

  opcaoSelecionada: {
    backgroundColor: "#6240a1",
    borderWidth: 1,
    borderColor: "#9470d4",
    paddingVertical: 15,
    paddingHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
  },

  textoOpcao: {
    color: "#fff",
    fontSize: 14,
    lineHeight: 20,
  },

  botoesContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 5,
    marginBottom: 10,
  },

  btnEnviar: {
    flex: 1,
    backgroundColor: "#6240a1",
    paddingVertical: 15,
    borderRadius: 8,
  },

  btnReiniciar: {
    flex: 1,
    backgroundColor: "#333",
    borderWidth: 1,
    borderColor: "#555",
    paddingVertical: 15,
    borderRadius: 8,
  },

  textoBtn: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 14,
  },

  resultado: {
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "#6240a1",
    borderRadius: 8,
    padding: 18,
    marginTop: 15,
  },

  resultadoTitulo: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 26,
  },

  imgBorbo: {
    width: "100%",
    height: 130,
    marginTop: 25,
    resizeMode: "cover",
  },
});