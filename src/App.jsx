import { useState } from 'react'
import './App.css'

function App() {
 const [board, setBoard] = useState(Array(9).fill(null));
const [isXNext, setIsXNext] = useState(true);


const result = calculateWinner(board);
const winner = result?.winner;
const winningLine = result?.line || [];


const handleClick = (index) => {
if (board[index] || winner) return;


const newBoard = [...board];
newBoard[index] = isXNext ? "X" : "O";
setBoard(newBoard);
setIsXNext(!isXNext);
};


const resetGame = () => {
setBoard(Array(9).fill(null));
setIsXNext(true);
};


const status = winner
? `Winner: ${winner}`
: board.every(Boolean)
? "It's a Draw!"
: `Next Player: ${isXNext ? "X" : "O"}`;
  return (
    <>
     <div className="container">
<h1>Tic Tac Toe</h1>
<p className="status">{status}</p>


<div className="board">
{board.map((value, index) => (
<button
key={index}
className={`cell ${winningLine.includes(index) ? "win" : ""}`}
onClick={() => handleClick(index)}
>
{value}
</button>
))}
</div>


<button className="reset" onClick={resetGame}>Restart</button>
</div>
    </>
  )
}

export default App


function calculateWinner(board) {
const lines = [
[0, 1, 2],
[3, 4, 5],
[6, 7, 8],
[0, 3, 6],
[1, 4, 7],
[2, 5, 8],
[0, 4, 8],
[2, 4, 6],
];


for (let line of lines) {
const [a, b, c] = line;
if (board[a] && board[a] === board[b] && board[a] === board[c]) {
return { winner: board[a], line };
}
}
return null;
}
