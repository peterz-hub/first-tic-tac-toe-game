import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const checkWinner = (board) => {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6],
    ];
    for (let line of lines) {
      const [a,b,c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
    }
    return null;
  };

  const handlePress = (index) => {
    if (board[index] || checkWinner(board)) return;
    const newBoard = board.slice();
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);

    const winner = checkWinner(newBoard);
    if (winner) {
      Alert.alert("Game Over", `${winner} Wins!`, [{ text: "Restart", onPress: resetGame }]);
    } else if (!newBoard.includes(null)) {
      Alert.alert("Game Over", `It's a Draw!`, [{ text: "Restart", onPress: resetGame }]);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <LinearGradient colors={['#0f2027', '#203a43', '#2c5364']} style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe</Text>
      <View style={styles.board}>
        {board.map((cell, index) => (
          <TouchableOpacity key={index} onPress={() => handlePress(index)} style={[
            styles.cell,
            (index + 1) % 3 === 0 ? { borderRightWidth: 0 } : {},
            index >= 6 ? { borderBottomWidth: 0 } : {},
          ]}>
            <BlurView intensity={50} tint="light" style={styles.blur}>
              <Text style={[styles.cellText, { color: cell === "X" ? "#ff6b6b" : "#4ecdc4" }]}>{cell}</Text>
            </BlurView>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
        <Text style={styles.resetButtonText}>Restart</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  },
  title: {
    fontSize:32,
    fontWeight:'bold',
    color:'#fff',
    marginBottom:20,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: {width: 2, height:2},
    textShadowRadius: 5,
  },
  board: {
    width: 300,
    height: 300,
    flexDirection:'row',
    flexWrap:'wrap',
  },
  cell: {
    width:'33.33%',
    height:'33.33%',
    borderWidth:1,
    borderColor:'rgba(255,255,255,0.3)',
    justifyContent:'center',
    alignItems:'center',
    padding:2,
  },
  blur: {
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    width:'100%',
    height:'100%',
    borderRadius:10,
  },
  cellText: {
    fontSize:48,
    fontWeight:'bold',
  },
  resetButton: {
    marginTop:30,
    backgroundColor:'rgba(255,255,255,0.2)',
    paddingHorizontal:40,
    paddingVertical:12,
    borderRadius:25,
    borderWidth:1,
    borderColor:'rgba(255,255,255,0.3)',
  },
  resetButtonText: {
    fontSize:18,
    fontWeight:'bold',
    color:'#fff',
  }
});
