import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GamePage from "./pages/GamePage";

function App() {
  return (
    <Router> {/* <-- Te falta envolver todo con el Router */}
      <Routes>
        <Route path='/wordle' element={ <GamePage />} />
      </Routes>
    </Router>
  )
}

export default App;