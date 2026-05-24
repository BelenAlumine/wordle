import "../styles/Square.css"

export const Square = ({ value, onChange }) => {
  return (
    <input 
      className='square'
      type="text"     
      value={value}
      onChange={(e) => onChange(e.target.value)}
      maxLength="1"
    />
  )
}

export default Square;