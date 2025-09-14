import { useState , useEffect} from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";



function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)
  
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){

      let todos= JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
    }
  , [])
  

  const saveToLS= () => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  
  const toggleFinished = () => {
    setshowFinished(!showFinished)
  }
   

  const handleEdit = (e,id) => {
    let t = todos.filter(i=> i.id===id)
    setTodo(t[0].todo)
    let newTodos=todos.filter(item=>{
     return item.id !== id
    });
    setTodos(newTodos)
    saveToLS()
   }

  const handleDelete = (e) => {
    let choice = confirm('Are you sure you want to delete this Todo');
    if (choice) {

      let id = e.target.name;
      let index = todos.findIndex(item => {
        return item.id === id
      })
      let newTodos = [...todos];
      newTodos.splice(index, 1)
      setTodos(newTodos)
      saveToLS()
    }
  }
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }


  return (
    <>
      <Navbar />
      <div className=" mx-3 md:container md:mx-auto my-3 md:my-5 rounded-xl bg-lime-200 p-5 min-h-[80vh] md:w-1/2">
      <h1 className='font-bold text-center text-2xl'>iTask - Manage your Todos at one place</h1>
        <div className="addTodo flex flex-col gap-4 mb-3">
          <h2 className='text-lg font-bold my-4'>Add a Todo</h2>
          <div className=" flex">
          <input placeholder='Enter your todo' onChange={handleChange} value={todo} type="text" className='w-full bg-white rounded-full px-3 py-1' />
          <button onClick={handleAdd} disabled={todo.length<=3} className='bg-lime-500 hover:bg-lime-600 text-sm font-bold p-2 py-1 rounded-full text-white disabled:bg-lime-400 ml-2' >Save</button>
          </div>
        </div>
        <input onChange={toggleFinished} type="checkbox" id="show" name="" checked={showFinished} /> 
        <label htmlFor="show" className='mx-2' >Show Finished</label>
        <div className="h-[1px] bg-lime-900  opacity-40 my-2 w-[90%] mx-auto"></div>
        <h2 className='text-lg font-bold my-2'>Your Todos</h2>
        <div className="todos w-full">
          {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex  justify-between my-3 bg-lime-100 p-1 rounded-sm">
              <div className='flex gap-2 '>

                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex h-full" >
                <button onClick={(e) => handleEdit(e, item.id)} className='bg-lime-500 hover:bg-lime-600 text-sm font-bold p-2 py-1 rounded-md text-white mx-1'><FaEdit /></button>
                <button onClick={handleDelete} name={item.id} className='bg-lime-500 hover:bg-lime-600 text-sm font-bold p-2 py-1 rounded-md text-white mx-1'><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>

    </>
  )
}

export default App
