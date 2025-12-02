import { use } from 'react';
import './App.css'
const promicess = fetch("http://localhost:3000/user").then(res => res.json());
function App() {
 const data = use(promicess)
 const formhandle = e => {
  e.preventDefault()
  const name = e.target.name.value;
  const email = e.target.email.value;
  const user = {name, email}
  fetch("http://localhost:3000/user", {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify(user)
  })
  .then(res => res.json())
  .then(data => {
    console.log("data after post", data);
    
  })
  

 }
  return (
    <>
      <h1>User Management Applycation !!! {data.length}</h1>
      <form onSubmit={formhandle} >
        <input type="text" name="name" placeholder='Name'/>
        <input type="text" name="email" placeholder='Email'/>
        <input type="submit" />
      </form>
      {
        data.map((item, idx) => <div key={idx}>
          <p>Name: {item.name}, Email:{item.email}</p>
        </div>)
      }
      
    </>
  )
}

export default App
