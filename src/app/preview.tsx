import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import { router, useLocalSearchParams } from "expo-router";

export default function Preview() {
  const { nome, cargo, empresa, anos, tecnologia, cor } =
    useLocalSearchParams();

  let corCard = "#3B82F6";

  if (cor === "Verde") {
    corCard = "#22C55E";
  } else if (cor === "Roxo") {
    corCard = "#A855F7";
  }

  let nivel = "Júnior";
  let badgeColor = "gray";

  const anosNumero = Number(anos);

  if (anosNumero >= 3 && anosNumero <= 5) {
    nivel = "Pleno";
    badgeColor = "blue";
  }

  if (anosNumero >= 6) {
    nivel = "Sênior";
    badgeColor = "gold";
  }

  return (
    <View style={styles.container}>
      <View style={[styles.card, { backgroundColor: corCard }]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {String(nome).charAt(0)}
          </Text>
        </View>

        <Text style={styles.nome}>{nome}</Text>

        <Text style={styles.info}>
          {cargo} - {empresa}
        </Text>

        <Text style={styles.tech}>
          Especialista em {tecnologia}
        </Text>

        <View style={[styles.badge, { backgroundColor: badgeColor }]}>
          <Text style={styles.badgeText}>{nivel}</Text>
        </View>

        <Text style={styles.anos}>
          {anos} anos de experiência
        </Text>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => router.back()}
      >
        <Text>Editar dados</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.finishButton}
        onPress={() => router.replace("/sucesso")}
      >
        <Text style={{ color: "#fff" }}>Finalizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  card: {
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    marginBottom: 30,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontSize: 32,
    fontWeight: "bold",
  },

  nome: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 20,
  },

  info: {
    color: "#fff",
    marginTop: 5,
  },

  tech: {
    color: "#fff",
    marginTop: 20,
  },

  badge: {
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "bold",
  },

  anos: {
    color: "#fff",
    marginTop: 10,
  },

  editButton: {
    borderWidth: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  finishButton: {
    backgroundColor: "#6C63FF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});