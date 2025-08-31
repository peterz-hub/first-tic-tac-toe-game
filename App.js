import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [animations] = useState(board.map(() => new Animated.Value(0)));
  const [score, setScore] = useState({ X: 0, O: 0, Draw: 0 });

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

    Animated.spring(animations[index], {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();

    const winner = checkWinner(newBoard);
    if (winner) {
      setScore(prev => ({ ...prev, [winner]: prev[winner] + 1 }));
      setTimeout(() => Alert.alert("Game Over", `${winner} Wins!`, [{ text: "Restart", onPress: resetGame }]), 300);
    } else if (!newBoard.includes(null)) {
      setScore(prev => ({ ...prev, Draw: prev.Draw + 1 }));
      setTimeout(() => Alert.alert("Game Over", "It's a Draw!", [{ text: "Restart", onPress: resetGame }]), 300);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    animations.forEach(anim => anim.setValue(0));
  };

  return (
    <LinearGradient colors={['#0f0c29', '#302b63', '#24243e']} style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe</Text>

      {/* Scoreboard */}
      <View style={styles.scoreboard}>
        <Text style={styles.scoreText}>X: {score.X}</Text>
        <Text style={styles.scoreText}>Draws: {score.Draw}</Text>
        <Text style={styles.scoreText}>O: {score.O}</Text>
      </View>

      {/* Board */}
      <View style={styles.board}>
        {board.map((cell, index) => {
          const scale = animations[index].interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] });
          const shadowOpacity = animations[index].interpolate({ inputRange: [0, 1], outputRange: [0, 0.8] });

          return (
            <TouchableOpacity
              key={index}
              style={styles.cell}
              onPress={() => handlePress(index)}
              activeOpacity={0.8}
            >
              <Animated.View style={[
                styles.tile,
                { transform: [{ scale }], shadowOpacity }
              ]}>
                <LinearGradient
                  colors={cell ? ['#ff3b3f', '#c70039'] : ['#434343', '#262626']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gradientTile}
                >
                  <Text style={styles.cellText}>{cell}</Text>
                </LinearGradient>
              </Animated.View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Restart Button */}
      <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
        <LinearGradient
          colors={['#ff3b3f', '#c70039']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientButton}
        >
          <Text style={styles.resetButtonText}>Restart</Text>
        </LinearGradient>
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
    fontSize:36,
    fontWeight:'bold',
    color:'#fff',
    marginBottom:20,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 6,
  },
  scoreboard: {
    flexDirection:'row',
    justifyContent:'space-between',
    width: '80%',
    marginBottom: 30,
    padding:10,
    backgroundColor:'rgba(255,255,255,0.1)',
    borderRadius:10,
    borderWidth:1,
    borderColor:'rgba(255,255,255,0.3)',
  },
  scoreText: {
    fontSize:18,
    fontWeight:'bold',
    color:'#fff',
  },
  board: {
    width: 320,
    height: 320,
    flexDirection:'row',
    flexWrap:'wrap',
  },
  cell: {
    width:'33.33%',
    height:'33.33%',
    padding:4,
  },
  tile: {
    flex:1,
    borderRadius:0, // straight-edged
    shadowColor:'#000',
    shadowOffset:{ width:0, height:6 },
    shadowRadius:8,
    elevation:6,
  },
  gradientTile: {
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  },
  cellText: {
    fontSize:48,
    fontWeight:'900',
    color:'#fff',
    textAlign:'center',
  },
  resetButton: {
    marginTop:30,
    borderRadius:0,
    overflow:'hidden',
    shadowColor:'#ff3b3f',
    shadowOffset:{ width:0, height:10 },
    shadowOpacity:0.8,
    shadowRadius:15,
    elevation:10,
  },
  gradientButton: {
    paddingHorizontal:50,
    paddingVertical:14,
    justifyContent:'center',
    alignItems:'center',
  },
  resetButtonText: {
    fontSize:20,
    fontWeight:'bold',
    color:'#fff',
  }
});
