import { useEffect, useState } from "react";
import { Text, View, StyleSheet, ScrollView, Image } from "react-native";
import { Button } from "@/components/ui/button";
import { useRouter } from "expo-router";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedView } from "@/components/themed-view";

const API = "http://192.168.1.46:5000";

async function getScores() {
  const res = await fetch(`${API}/scoretres`);
  if (!res.ok) throw new Error("Error cargando scores");
  return await res.json();
}

export default function ScoresScreen() {

  const [scores, setScores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    async function loadScores() {
      try {
        const data = await getScores();
        setScores(data);
      } catch (err) {
        console.log("Error cargando scores", err);
      } finally {
        setLoading(false);
      }
    }

    loadScores();
  }, []); //

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#63b3ed", dark: "#353636" }}
      headerImage={
        <Image
          source={require("@/assets/images/test.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView className="items-center">
        <Text style={styles.titleMain}>Tres en raya</Text>
      </ThemedView>

      <Text style={styles.title}>SCORES</Text>

      {loading && <Text style={styles.loadingText}>Cargando...</Text>}

      {!loading && scores.length === 0 && (
        <Text style={styles.loadingText}>No hay scores guardados</Text>
      )}

      {!loading && scores.length > 0 && (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {scores.map((player, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.name}>{player.name}</Text>
              <Text style={styles.score}>Victorias: {player.wins}</Text>
              <Text style={styles.score}>Derrotas: {player.losses}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      <Button
        title="Volver"
        style={styles.buttonReturn}
        onPress={() => router.back()}
      />

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 180,
    width: 180,
    bottom: 30,
    left: 120,
    borderRadius: 15,
    position: "absolute",
  },
  titleMain: {
    fontSize: 30,
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    textAlign: "center",
    marginVertical: 20,
    fontWeight: "bold",
  },
  loadingText: {
    textAlign: "center",
    fontSize: 18,
    marginBottom: 10,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#DED5D5",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    alignItems: "center",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  score: {
    fontSize: 18,
  },
  buttonReturn: {
    backgroundColor: "#C72020",
    width: 300,
    marginHorizontal: 25,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },
});
