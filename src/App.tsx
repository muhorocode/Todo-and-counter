import {useState} from 'react'

function App(){

  const [count, setCount]= useState(0)
  
  const increment=()=>{
    setCount(prev=>prev +1)
  }
  const reset=()=>{
    setCount(0)
  }

  const [random]=useState(()=>{
    return Math.floor(Math.random()*100)
  })
  const[user, setUser]=useState({name:'Elijah', age:27})
  const celebrateBirth=()=>setUser(prev=>({...prev,age:prev.age+1}))

  const [todo, setTodo]=useState(['learn react'])
  const[newTodo, setNewtodo]=useState('')

  const addtodo=()=>{
    if(newTodo.trim()==='')
    return
    setTodo(prev=>[...prev, newTodo])
    setNewtodo('')
  }
  return(
    <div style={{padding: "20px", fontFamily: "Arial" }}>
      <h1>User</h1>
      <p>
        Name:{user.name}<br/>
        Age:{user.age}
      </p>
      <button onClick={celebrateBirth}>Celebrate Birthday 🎂</button>
      <h1>Counter Example</h1>
      <p>Count:{count}</p>
      <button className='buttoncont' onClick={increment}>Increment</button>
      <button className='buttoncont' onClick={reset}>Reset Count</button>

      <h1>Random Number</h1>
      <p>Example:{random}</p>

      <h1>To Do List</h1>
      <input type='text' value={newTodo} onChange= {e=>setNewtodo(e.target.value)}placeholder='Add to do...'/>
      <button onClick={addtodo}>Add</button>
      <ul>
        {todo.map((todo,index)=>(
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  )
}

export default App