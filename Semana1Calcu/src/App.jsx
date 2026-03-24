import { useState } from 'react'
import './App.css'
import InputText from './Components/InputText1'
import Boton from './Components/Boton1'

function App() {

  const [numero1, setNumero1] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);


   const calcularSuma = () =>{
    let suma = numero1 + numero2;
    setResultado(suma);
  }

  return (
    <>

    <h1>Calculo de suma de 2 numeros</h1>
    <InputText
      label="Ingrese el primer numero"
      placeholder="Primer numero"
      value={numero1}
      onChange={(e) => setNumero1(Number(e.target.value))}
      type="number"
    />
 
       <InputText
      label="Ingrese el segundo numero"
      placeholder="Segundo numero"
      value={numero2}
      onChange={(e) => setNumero2(Number(e.target.value))}
      type="number"
    />
 
    <Boton
      label="Calcular suma"
      onClick={calcularSuma}
    />

        <h2>Resultado: {resultado}</h2>


    </>
  )
}

export default App
