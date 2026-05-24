import { useState } from 'react'
import BoardRow from '../components/BoardRow';
import "../styles/GamePage.css"

const WORD = 'BUENO';

const GamePage = () => {
  const [attemps, setAttemp] = useState([
    {id: 1, active: true, data: ''},
    {id: 2, active: false, data: ''},
    {id: 3, active: false, data: ''},
    {id: 4, active: false, data: ''},
    {id: 5, active: false, data: ''},
    {id: 6, active: false, data: ''},
  ]);
  const [currentAttemp, setCurrentAttemp] = useState(0);
  const [wordAttemp, setWordAttemp] = useState('');
  
  const handleSquareChange = (index, value) => {
    const newAttemps = [...attemps];
    let currentWord = newAttemps[currentAttemp].data.split('')
    currentWord[index] = value.toUpperCase();
    newAttemps[index].data = currentWord.join(''); 
    
    setCurrentAttemp(newAttemps); 
  }

  const sendAttemp = () => {
    const currentWord = attemps[currentAttemp].data;
    console.log('palabra enviada:', currentWord);
    if (currentAttemp<attemps.length-1) {
      setCurrentAttemp(currentAttemp+1);
      // comparar WORD con input de usuario
    } else {
      // devolver pantalla de fin de juego
      console.log('Fin del juego');
    }
  }

  return (
    <div className='page-container'>
      <div className='title-container'>
        <h1>Wordle</h1>
      </div>
      <div className='board-container'>
        <BoardRow rowData={attemps[0].data} onSquareChange={handleSquareChange} />
        <BoardRow rowData={attemps[1].data} onSquareChange={handleSquareChange} />
        <BoardRow rowData={attemps[2].data} onSquareChange={handleSquareChange} />
        <BoardRow rowData={attemps[3].data} onSquareChange={handleSquareChange} />
        <BoardRow rowData={attemps[4].data} onSquareChange={handleSquareChange} />
        <BoardRow rowData={attemps[5].data} onSquareChange={handleSquareChange} />
      </div>
      <div className='keyword-container'>
        QWERTYUIOP
        ASDFGHJKLÑ
        ZXCVBNM
        <button onClick={sendAttemp}>
          Send
        </button>
      </div>
    </div>
  )
}

export default GamePage;