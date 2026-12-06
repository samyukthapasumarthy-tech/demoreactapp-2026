
import { BrowserRouter } from 'react-router-dom'
import NavBar from './pages/NavBar'
//import './App.css'

function App() {
  

  return (
    <div>
      <h2 style={{textAlign:"center"}}>React Router Demo</h2>
      <BrowserRouter>
      <NavBar/>
      </BrowserRouter>
    </div>
  )
}

export default App
