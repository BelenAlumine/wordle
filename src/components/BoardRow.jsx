import Square from "./Square.jsx";
import "../styles/BoardRow.css"

export const BoardRow = ({ rowData = '', onSquareChange }) => { // 1. Forzamos que rowData por defecto sea un string vacío
  return (
    <div className='board-row'>
      {/* 2. Usamos rowData.charAt(pos) en lugar de rowData[pos] porque charAt nunca rompe si el string está vacío */}
      <Square value={rowData.charAt(0)} onChange={(val) => onSquareChange(0, val)} />
      <Square value={rowData.charAt(1)} onChange={(val) => onSquareChange(1, val)} />
      <Square value={rowData.charAt(2)} onChange={(val) => onSquareChange(2, val)} />
      <Square value={rowData.charAt(3)} onChange={(val) => onSquareChange(3, val)} />
      <Square value={rowData.charAt(4)} onChange={(val) => onSquareChange(4, val)} />
    </div>
  )
}

export default BoardRow;