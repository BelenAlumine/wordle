import { useState } from 'react'
import "./App.css";

const WORD = 'BUENO';

function Square({ onClick }) {
  return (
    <input 
      className='square'
      type="text"     
      onClick={onClick} 
      maxLength="1"
    />
  )
}

const BoardRow = () => {
  return (
    <div className='board-row'>
      <Square></Square>
      <Square></Square>
      <Square></Square>
      <Square></Square>
      <Square></Square>
    </div>
  )
}

const GameBoard = () => {
  const [attemp, setAttemp] = useState([
    {id: 1, active: true, data: ''},
    {id: 2, active: false, data: ''},
    {id: 3, active: false, data: ''},
    {id: 4, active: false, data: ''},
    {id: 5, active: false, data: ''},
    {id: 6, active: false, data: ''},
  ]);
  const [currentAttemp, setCurrentAttemp] = useState(0);
  
  const handleChange = (index, value) => {
    const newAttemps = [...attemps];
    newAttemps[index].data = value; // ?
    setCurrentAttemp(newAttemps[index]); 
  }

  const sendAttemp = () => {
    const attemp = attemps[currentAttemp];
    if (currentAttemp<attemps.length-1) {
      setCurrentAttemp(currentAttemp+1);
      // comparar WORD con input de usuario
    } else {
      // devolver pantalla de fin de juego
    }
  }

  return (
    <div className='page-container'>
      <div className='title-container'>
        <h1>Wordle</h1>
      </div>
      <div className='board-container'>
        <BoardRow></BoardRow>
        <BoardRow></BoardRow>
        <BoardRow></BoardRow>
        <BoardRow></BoardRow>
        <BoardRow></BoardRow>
        <BoardRow></BoardRow>
      </div>
      <div className='keyword-container'>
        QWERTYUIOP
        ASDFGHJKLÑ
        ZXCVBNM
      </div>
    </div>
  )
}

function App() {
  return <GameBoard></GameBoard>
}

export default App;





/*
import { useState } from 'react'
import "./App.css";

const ATTEMP = { 
  1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6' 
}

const Square = ({ children, isSelected, updateBoard, index }) => {
  const className = `square ${isSelected ? 'selected' : ''}`
  
  const handleClick = () => {
    // Al hacer click se tiene que poder escribir en el cuadrado
    console.log('click en cuadrado');
    // llamar a función de escribir?
  }

  return (
    <input 
      className='square'
      type="text"
      value={children}       
      onChange={updateBoard} 
      maxLength="1"
    />
  )
}

const GameBoard = () => {
  const attemps = [attemp, setAttemp] = useState([
    {id: 1, active: true, data: ''},
    {id: 2, active: false, data: ''},
    {id: 3, active: false, data: ''},
    {id: 4, active: false, data: ''},
    {id: 5, active: false, data: ''},
    {id: 6, active: false, data: ''},
  ]);
  const currentAttemp = [currentAttemp, setCurrentAttemp] = useState(0);
  
  const handleChange = (index, value) => {
    const newAttemps = [...attemps];
    newAttemps[index].data = value;
    setCurrentAttemp(newAttemps); 
  }

  const sendAttemp = () {}

  return (

  )
}

function App() {
  //const [board, setBoard] = useState(Array(30).fill(null));
  const [board, setBoard] = useState(
    ['o', 'r', 'a', 't', 'e', 'g', 'r', 'i', 't', 'o', 'm', 'u', 'j', 'e', 'r', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''
  ]);
  const [attemp, setAttemp] = useState(ATTEMP[1]);
  
  const updateBoard = () => {

  }

  

  console.info(board);

  return (
    <main className='board'>
      <h1>Wordle</h1>
      <section className='game'>
        {
          board.map((_, index) => {
            return (
              <Square
                key={index}
                index={index}
                updateBoard={updateBoard}
              >
                {board[index]}
              </Square>            
            )
          })
        }
      </section>

}    </main>

  )
}

export default App;
*/