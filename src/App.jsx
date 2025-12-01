import { use } from 'react';
import './App.css'
const promicess = fetch("http://localhost:3000/user").then(res => res.json());
function App() {

 const data = use(promicess)
  return (
    <>
      <h1>User Management Applycation !!! {data.length}</h1>
      {
        data.map((item, idx) => <div key={idx}>
          <p>Name: {item.name}, Email:{item.email}</p>
        </div>)
      }
      
    </>
  )
}

export default App
