import { use, useState } from 'react';
import './App.css'
const promicess = fetch("http://localhost:3000/user").then(res => res.json());
function App() {
 const intialdata = use(promicess)
 const [users, setUsers] = useState(intialdata) 
 const formhandle = e => {
  e.preventDefault()
  const name = e.target.name.value;
  const email = e.target.email.value;
  const user = {name, email}
  fetch("http://localhost:3000/user",{
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(user)
  })
  .then(res => res.json())
  .then(data => {
    const newUsers = [...users, data]
    setUsers(newUsers)
    console.log("fater posting data", data);
    
  }
  )

 }
  return (
    <>
      <h1>User Management Applycation !!! {users.length}</h1>
      <form onSubmit={formhandle} >
        <input type="text" name="name" placeholder='Name'/>
        <input type="text" name="email" placeholder='Email'/>
        <input type="submit" />
      </form>
      {
        users.map((item) => <div key={item.id}>
          <p>Name: {item.name}, Email:{item.email}</p>
        </div>)
      }
      
    </>
  )
}

export default App
