import './App.css'
import { env } from './lib/env'

function App() {
  console.log('API URL', env.VITE_API_URL)

  return <p>Trello Clone App</p>
}

export default App
