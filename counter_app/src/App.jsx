import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'

function App() {
let [countr, setCountr ] = useState(0)

 // const [count, setCount] = useState(0)
//let countr =30;
const addvalue = () =>  { //countr vaule incresed up to 20
  if(countr < 20){
    setCountr(prev => prev +1);
  }
  // countr =countr + 1;
  // setCountr(countr);
  //console.log(countr);
}
 
const remove_value = () => {  //countr value decreased up to 0
  if(countr > 0){
    setCountr(prev => prev -1);
  }
  //setCountr(--countr);
  //console.log(countr);
}
 

  return (
    <>
   
      <h1>Counter viteReact whith vs {countr}</h1>

      <h2>Counter : {countr}</h2>

      <button onClick={addvalue}>Add Value {countr}</button>
      <button onClick={remove_value}>Remove Value {countr}</button>

      <p>Counter No. {countr} </p>
    </>
  )
}

export default App
