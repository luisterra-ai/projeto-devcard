import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DevCard</Text>
      <Text style={styles.subtitle}>Seu cartão de visita digital de dev mobile</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/cadastro")}>
        <Text style={styles.buttonText}>Criar meu cartão</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 42, fontWeight: "bold", color: "#6C63FF" },
  subtitle: { fontSize: 16, textAlign: "center", marginTop: 10, marginBottom: 40 },
  button: { backgroundColor: "#6C63FF", padding: 15, borderRadius: 10, width: "100%" },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});