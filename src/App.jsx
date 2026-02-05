// import React, { useEffect, useState } from 'react'
// import {createClient} from "@supabase/supabase-js"
// const supabase_url = "https://llhrnugisxlflzexrege.supabase.co"
// const supabase_key = "sb_publishable_u28eh_1DjlAbOeNMbVTgqQ_1rtCMLSZ"
// const supabase = createClient(supabase_url ,supabase_key)
// console.log(supabase)
// const App = () => {
//   const [email ,setemail] = useState("")
//   const [password , setpassword] = useState("")
//   const [userdata , setuserdata] = useState("")
//   const [name ,setname] = useState("")
//   const [fatherName ,setfathername] = useState("")
//   useEffect(function(){
//     async function checkdata() {
//       const {data ,error} = await supabase.auth.getSession()
//       setuserdata(data)
//     }
//     checkdata()
 
//   },[])
//   async function handlesignup(){
// const {data ,error} = await supabase.auth.signUp({
//   email:email, 
//   password : password,
// options: {
//     data: {
//       name: name,
//       fatherName: fatherName
//     }
//   }
  
// })
// if(error){
//   alert("error something babay" ,error)
// }
// else{
//   setuserdata(data)
// }
//     }
//     async  function handlesignin(){
//     let {data ,error} = await supabase.auth.signInWithPassword({
//       email : email,
//       password : password
//     })
//     if(error){
//       alert("something called error baby " ,error)
//     }
//     else{
//       setuserdata(data)
//     }
//     }
//     async function logout() {
//       let {data ,error } = await supabase.auth.signOut()
//       setuserdata(null)
//     }
//  return (
//   userdata?.session != null ? (
//     <div>
//       <>
//       <h1>welecome my app {userdata.session.user.email}</h1>
//       <h1>name : {userdata?.session?.user?.user_metadata?.name}</h1>
//       <button onClick={logout}>logout</button>
//       </>
//     </div>
//   ) : (
//     <>
//       <div>
//         <input type="email" placeholder='email' required onChange={(e)=> setemail(e.target.value)}/>
//         <input type="password" placeholder='password' required onChange={(e)=>setpassword(e.target.value)} />
//            <input type="name" placeholder='name' required onChange={(e)=> setname(e.target.value)}/>
//         <input type="fathername" placeholder='password' required onChange={(e)=>setfathername(e.target.value)} />
//         <button onClick={handlesignup}>Singnup</button>
//       </div>
//       <hr />
//          <div>
//         <input type="email" placeholder='email' required onChange={(e)=> setemail(e.target.value)}/>
//         <input type="password" placeholder='password' required onChange={(e)=>setpassword(e.target.value)} />
//         <button onClick={handlesignin}>Signin</button>
//       </div>
//     </>
//   )
// )


// }

// export default App
import { ChangingContext } from './Maincontext/Maincontext'
import  { Route , Routes} from 'react-router-dom'
import Signup from './Components/Signup'
import Signin from './Components/Signin'
import Dashboard from './Components/Dashboard'
import ProtectedRoute from './ProtectedRoute'
const App = () => {
  return (
    <div>
<Routes>
  <Route path='/' element={<Signup/>}/>
  <Route path='/signin' element={<Signin/>}/>
  <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute> }/>
</Routes>
    </div>
  )
}

export default App

