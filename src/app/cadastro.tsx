import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [anos, setAnos] = useState("");
  const [tecnologia, setTecnologia] = useState("");
  const [cor, setCor] = useState("Azul");

  const [erroNome, setErroNome] = useState("");
  const [erroCargo, setErroCargo] = useState("");
  const [erroAnos, setErroAnos] = useState("");
  const [erroTecnologia, setErroTecnologia] = useState("");

  function validar() {
    let valido = true;

    if (nome.length < 3) {
      setErroNome("Nome inválido");
      valido = false;
    } else {
      setErroNome("");
    }

    if (!cargo) {
      setErroCargo("Cargo obrigatório");
      valido = false;
    } else {
      setErroCargo("");
    }

    if (Number(anos) <= 0) {
      setErroAnos("Digite anos válidos");
      valido = false;
    } else {
      setErroAnos("");
    }

    if (!tecnologia) {
      setErroTecnologia("Tecnologia obrigatória");
      valido = false;
    } else {
      setErroTecnologia("");
    }

    if (valido) {
      router.push({
        pathname: "/preview",
        params: {
          nome,
          cargo,
          empresa,
          anos,
          tecnologia,
          cor,
        },
      });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro</Text>

      <TextInput
        placeholder="Nome completo"
        style={styles.input}
        onChangeText={setNome}
      />

      {erroNome ? <Text style={styles.error}>{erroNome}</Text> : null}

      <TextInput
        placeholder="Cargo"
        style={styles.input}
        onChangeText={setCargo}
      />

      {erroCargo ? <Text style={styles.error}>{erroCargo}</Text> : null}

      <TextInput
        placeholder="Empresa"
        style={styles.input}
        onChangeText={setEmpresa}
      />

      <TextInput
        placeholder="Anos de experiência"
        style={styles.input}
        keyboardType="numeric"
        onChangeText={setAnos}
      />

      {erroAnos ? <Text style={styles.error}>{erroAnos}</Text> : null}

      <TextInput
        placeholder="Tecnologia favorita"
        style={styles.input}
        onChangeText={setTecnologia}
      />

      {erroTecnologia ? (
        <Text style={styles.error}>{erroTecnologia}</Text>
      ) : null}

      <View style={styles.colors}>
        <TouchableOpacity onPress={() => setCor("Azul")}>
          <Text>🔵 Azul</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setCor("Verde")}>
          <Text>🟢 Verde</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setCor("Roxo")}>
          <Text>🟣 Roxo</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={validar}>
        <Text style={styles.buttonText}>Gerar Cartão</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  error: {
    color: "red",
    marginBottom: 10,
  },

  colors: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },

  button: {
    backgroundColor: "#6C63FF",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});