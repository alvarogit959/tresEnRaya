import { Image } from "expo-image";
//react native
//Escribir nombre, si no hay nombre facil y dificil da error. (permitir scores)
//Facil creacion random de posiciones de la ficha de la ia
//Dificil con algoritmo realista de ia evitando que gane

//si 3 en raya ganas
//si ia gana pierdes
//empate no da puntos

//guardar nombre, numero victorias y numero derrotas
//scores solo se abre desde el principal

//CAMBIAR IP A LA CORRECTA EN GAME.TSX!!!
//npm install express mongoose cors
// cd .\my-app\
//node server.js
// npx expo start --port 8080
//press e para abrir
import { Platform, StyleSheet, Text, TextInput, View } from "react-native";

import { Collapsible } from "@/components/ui/collapsible";
import { ExternalLink } from "@/components/external-link";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Button } from "@/components/ui/button";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Fonts } from "@/constants/theme";
import { useRouter } from 'expo-router';
import { useState } from "react";

export default function TabTwoScreen() {
  const router = useRouter();
  const [name, setName] = useState("");

  return (
    <ParallaxScrollView 
      headerBackgroundColor={{ light: "#63b3ed", dark: "#353636" }}
      
      headerImage={
        <Image
          source={require("@/assets/images/test.png")}
          style={styles.reactLogo}
        />
      }>
      <ThemedView className="items-center ">
        <Text className="text-black text-4xl items-center font-bold font ">
          Tres en raya
        </Text>
      </ThemedView>
      <ThemedText className="text-black items-center">Bienvenido! Escriba su nombre y seleccione dificultad.</ThemedText>
    <TextInput value={name} onChangeText={setName} placeholder="Escriba su nombre..." style={styles.textInput}></TextInput>

      <Button
        title="Facil"
        style={styles.buttonEasy}
        onPress={() => {

          if (!name.trim()) {
            alert("Escriba su nombre");
            return;
          }

          router.push({
            pathname: "/game",
            params: { name, difficulty: "easy" }
          });

        }}
      />
          
      <Button
        title="Dificil"
        style={styles.buttonDifficult}
        onPress={() => {if (!name.trim()) {
            alert("Escriba su nombre");
            return;
          }
          router.push({
            pathname: "/game",
            params: { name, difficulty: "difficult" }
          });

        }}
      />


          
    <Button /* onPress={() => alert('Click')}*/  style={styles.buttonScores} title="Scores"
    onPress={() => router.push({pathname:'/scores'})}
          ></Button>
    </ParallaxScrollView>
    
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#0000000",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  reactLogo: {
    height: 180,
    width: 180,
    bottom: 30,
    left: 120,
    borderRadius: 15,
    position: "absolute",
  },
  fondoTest: {
    backgroundColor: "#63b3ed",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  textInput: {
    marginTop:30,
    backgroundColor: "#DED5D5",
    marginHorizontal: 25,
    borderRadius:5
  },
  buttonEasy:{
    marginTop:5,
    backgroundColor: "#399DDB",
        width:300,
    marginHorizontal: 25,

  },
    buttonDifficult:{
    marginTop:5,
    backgroundColor: "#DB7839",
    width:300,
    marginHorizontal: 25,
    justifyContent: "center",
    alignItems:"center"
  },
  buttonScores:{
    color: "#000000",
    marginTop:140,
    backgroundColor: "#DBC839",
    width:300,
    marginHorizontal: 25,
    justifyContent: "center",
    alignItems:"center"
  },
}); 
