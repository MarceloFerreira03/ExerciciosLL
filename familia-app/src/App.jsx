import { useState } from 'react'
import Formulario from './pages/formulario/Formulario'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Formulario/>
    </div>
  )
}

export default App
