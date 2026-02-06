import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/ui/button";
import { useRouter, useLocalSearchParams } from "expo-router";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { easyMove } from "@/logic/aiEasy";
import { hardMove } from "@/logic/aiHard";

export default function GameScreen() {

   const router = useRouter();
   const { name, difficulty } = useLocalSearchParams();
   /*
  const [loaded] = useFonts({
    PressStart2P: require("../assets/fonts/PressStart2P-Regular.ttf"),
  });*/
   const [wins, setWins] = useState(0);
   const [losses, setLosses] = useState(0);
        const [board, setBoard] = useState(Array(9).fill(null));
const [status, setStatus] = useState("");
const [gameOver, setGameOver] = useState(false);

   function checkWinner(b:any[]) {

     const lines = [
       [0,1,2],[3,4,5],[6,7,8],
       [0,3,6],[1,4,7],[2,5,8],
       [0,4,8],[2,4,6]
     ];

     for (let [a,b1,c] of lines) {
       if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
         return b[a];} }
     return null;
   }

 function handleMove(index:number){
    if(board[index] || gameOver) return;

    let newBoard = [...board];
    newBoard[index] = "X";

    let winner = checkWinner(newBoard);

    if(winner === "X"){
      setBoard(newBoard);
      setWins(w => w + 1);
      setStatus("Victoria!");
      setGameOver(true);
      return;
    }

    const move = difficulty === "easy"
      ? easyMove(newBoard)
      : hardMove(newBoard);

    if(move !== -1){
      newBoard[move] = "O";
    }

    winner = checkWinner(newBoard);

    setBoard(newBoard);

    if(winner === "O"){
      setLosses(l => l + 1);
      setStatus("Derrota...");
      setGameOver(true);
      return;
    }

    if(!newBoard.includes(null)){
      setStatus("Empate");
      setGameOver(true);
    }
  }

  async function saveSession(){
//CAMBIAR IP A LA CORRECTA!!!
//192.168.1.46
const API = "http://192.168.1.46:5000";
     await fetch(`${API}/scoretres`, {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({
         name,
         wins,
         losses
       })
     });

   }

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

      <Text className="text-black text-4xl items-center font-bold font " style={styles.title}>Tres en raya</Text>
      <Text style={styles.status}>{status}</Text>

      <View>
        {[0,1,2].map(r => (
          <View key={r} style={{flexDirection:"row",justifyContent:"center"}}>
            {[0,1,2].map(c => {

              const index = r*3 + c;

              return (
                <Button
                  key={index}
                  title={board[index] ?? ""}
                  style={styles.buttonTres}
                  onPress={() => handleMove(index)}
                />
              );
            })}
          </View>
        ))}
      </View>

      {gameOver && (
        <Button
          title="Volver a jugar"
          onPress={() => {
            setBoard(Array(9).fill(null));
            setStatus("");
            setGameOver(false);
          }}
        />
      )}

      <Button
        title="Guardar y volver"
        onPress={async () => {
          await saveSession();
          router.back();
        }}
      />

    </ParallaxScrollView>
  );
}

 const styles = StyleSheet.create({
        status:{
          textAlign:"center",
          fontSize:22,
          marginBottom:10
        },

   reactLogo: {
     height: 180,
     width: 180,
     bottom: 30,
     left: 120,
     borderRadius: 15,
     position: "absolute",
   },

   title:{
     fontSize:30,
     textAlign:"center"
   },

   buttonTres:{
       fontSize:40,
     backgroundColor:"#63b3ed",
     textAlign:"center",
     justifyContent: "center",
     alignItems:"center",
     width:90,
     height:90,
     margin:8
   }

 });
