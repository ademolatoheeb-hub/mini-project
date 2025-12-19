// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div> 
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import Navbar from "./components/Navbar"; 
import Card from "./components/Card"; 
import Form from "./components/Form"; 
import "./App.css";

export default function App() { 
return ( 
<div> 
    <Navbar /> 
    <main className="container">
        <h1>Hello, this is a helper project</h1> 
        <h2>Mini Frontend Helper Project</h2> 
        <div className="card-grid"> 
            <Card title="React" description="A JavaScript library for building UIs" /> 
            <Card title="CSS" description="Style your web applications" /> 
            <Card title="JavaScript" description="The language of the web" /> 
        </div> 
        <Form /> 
        </main> 
</div> ); }
