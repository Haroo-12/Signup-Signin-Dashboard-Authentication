import React, { use, useContext ,useEffect ,useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MdDelete} from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { ChangingContext } from '../Maincontext/Maincontext'
import { supabase } from '../SupabaseCient'
const Dashboard = () => {


      const { userdata ,setuserdata , error ,seterror} = useContext(ChangingContext)
      const [todos ,setTodos] = useState([])
      const [inputs ,setinputs] = useState("")
      const [newindex , setnewindex] = useState(Number)
      const [displayone , setdisplayone] = useState("hidden")
      const [displaytwo ,setdisplaytwo] = useState("block")
  let navigate = useNavigate()
      async function logout(e) {
        e.preventDefault()
      let {data ,error } = await supabase.auth.signOut()
      if(!error){
    setuserdata(null)
      navigate("/")
      }
  
    }
    async  function getdata(){
      let { data, error } = await supabase
  .from('TaskData')
  .select('*')
  .eq('user_id', userdata.user.id)
  if(!error){
    setTodos(data)
  }
  else{
    console.log("error" ,error)
  }
    }
    useEffect(()=>{
      getdata()
    },[])
      const users = userdata.user
  
 async function Createtask(e){
    if(inputs === "" || inputs === null){
      alert("Please fill the input field")
      return
    }
    else{
      let { data, error } = await supabase
  .from("TaskData")
  .insert({
    task: inputs,
    user_id: users.id
  })
  .select()
  .single()

if (!error) {
  setTodos([...todos, data]) 
}
else{
  console.log("error" ,error)
}

    }

}
async function handleEdit(index) {

   setinputs(todos[index].task)
  setnewindex(index)

  setdisplayone("block")
  setdisplaytwo("hidden")
}
async function handleDelete(index){
  let taskId = todos[index].id
  let {data ,error} = await supabase
  .from("TaskData")
  .delete()
  .eq("id", taskId)
  if(!error){
  setTodos(todos.filter(items => items.id !== taskId))
  }
  else{
    console.log("error" , error)
  }

  
}
async function Updatetask(){
  let taskId = todos[newindex].id
   if(inputs === "" || inputs === null){
      alert("Please fill the input field")
      return
    }
    else{
      const {data ,error} = await supabase
      .from("TaskData")
      .update({task :inputs})
      .eq("id" , taskId)
   if(!error){
    let updatedTodos = [...todos]
    console.log("updatetask" , updatedTodos)
    updatedTodos[newindex].task = inputs
    setTodos(updatedTodos)
   }
else{
  console.log("error" ,error)
}
  setdisplaytwo("block")
  setdisplayone("hidden")
  setinputs("")
    }

}

  return (
    <div>
      <div>
      <h1 className='text-5xl font-bold text-center py-5  '> Welcome <span className='text-[#3AB397]'>{userdata.user.user_metadata.name}</span> </h1>
      </div>
      <div className='flex w-[100%] justify-between px-5 items-center '>
 <button className='px-5 py-4 border-2 rounded cursor-pointer bg-[#3AB397] text-white font-bold' onClick={logout}>Log Out</button>

{userdata &&(
  <>
  <div className='flex flex-col font-bold'>
  <p> <span className='text-[#3AB397]'>Email</span> : {userdata.user.email}</p>
  <p><span className='text-[#3AB397]'>Name</span> : {userdata.user.user_metadata.name}</p>
  <p> <span className='text-[#3AB397]'>Fname</span> : {userdata.user.user_metadata.fatherName}</p>
  </div>
  
   
   <div className=''>
      <img src={userdata.user.user_metadata.avatar} alt="Avatar" className="w-20 h-20 rounded-full" />
   </div>
    
  
  </>
)
}
      </div>
 
<div className='flex w-[100%] justify-center items-center my-4'>
  <input type="text" placeholder='createtask' className='border  rounded px-3 py-4 m-3 w-[50%]' value={inputs} onChange={(e)=> setinputs(e.target.value)}/>
  <button onClick={Createtask}  className={`border-2 text-white font-bold border-white cursor-pointer rounded px-3 py-4 bg-[#3AB397] m-3 ${displaytwo}`}>Add task</button>
  <button onClick={Updatetask}  className={`border-2 text-white font-bold border-white cursor-pointer rounded px-3 py-4 m-3 bg-[#3AB397] ${displayone}`}>Update</button>
</div>
 <div className='w-[100%]  flex flex-col items-center justify-center'>
   {todos.map(function(items ,index){
        return(
<div key={index} className='flex  m-2 justify-between w-[70%] rounded border border-[#3AB397] items-center'>
<div className='font-bold p-3 flex justify-center items-center m-2' ><span className='text-white w-[20px] h-[20px] m-1 bg-[#3AB397] rounded-full flex items-center justify-center'>{index +1}</span> {items.task}</div>
<div>
  <button className='px-3 py-3 m-2 border border-green-500 rounded bg-[#3AB397] cursor-pointer text-white' onClick={()=>{handleEdit(index)}}><FaEdit /></button>
<button className='px-3 py-3 m-2 border border-green-500 rounded cursor-pointer ' onClick={()=>{handleDelete(index)}}><MdDelete /></button>
</div>
</div>
        ) 
      })}
 </div>
    </div>
  )
}

export default Dashboard
