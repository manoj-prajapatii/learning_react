 import {useState,useEffect} from "react";
 function App(){
  const [todos, setTodos] = useState(() =>{
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  useEffect(() =>{
    localStorage.setItem('todos', JSON.stringify(todos));
  },[todos]);
  function addTodo(){
    if (input.trim === '') return;
    setTodos([...todos, { text : input, done: false}]);
    setInput('');
  }
  function deleteTodo(index){
    setTodos(todos.filter((_, i) => i !== index));
  }
  function toggleTodo(index){
    const updated = todos.map((todo, i) =>
    i === index ? {... todo,done: !todo.done} : todo);
    setTodos(updated);
  }
  return (
    <div style={{
      border:'4px solid white',
      borderRadius:'10px',
      width :'fit-content',
      margin :'20px auto',
      padding:'20px',
      fontFamily:'sans-sarif'
      }}>
      <h1>My Todo List</h1>
      <input
      style={{
        
      }}
       value={input}
       onChange={(e) => setInput(e.target.value)}
       placeholder="New Task Enter kro"
       onKeyDown={(e) => e.key === 'Enter' && addTodo()}
       />
       <button style={{
        borderRadius: '10px',
        marginLeft:'5px'
        }}onClick={addTodo}>Add</button>
       <ul>
        {todos.map((todo,index)=> (
          <li key ={index}>
            <span 
              onClick={() => toggleTodo(index)}
              style={{textDecoration:todo.done? 'line-through' : 'none',
                cursor:'pointer',
              }}
              >{todo.text}
              </span>
          <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
       </ul>
    </div>
  );
 }
 export default App;