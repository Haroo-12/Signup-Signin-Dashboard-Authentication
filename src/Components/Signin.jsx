import React, { useContext ,useEffect ,useState } from 'react'
import { ChangingContext } from '../Maincontext/Maincontext'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../SupabaseCient'
const Signin = () => {
        const [password , setpassword] = useState("")
        const [email ,setemail] = useState("")
        
    let navigate = useNavigate()
    const { userdata ,setuserdata , error ,seterror} = useContext(ChangingContext)
 
    async function handleSignin(e) {
        e.preventDefault()
       let {data ,error} = await supabase.auth.signInWithPassword({
      email : email,
      password : password
    })
    if(error){
        seterror(error)
    }
    else{
                   setuserdata(data.session)
        navigate("/dashboard")
         setemail("")
            setpassword("")

    }
    }
  return (
    <div className='flex justify-center items-center w-full h-[100vh]'>
     <form  onSubmit={handleSignin} className='w-[40%] h-[400px] border-2 border-[#3AB397] rounded-3xl  flex flex-col items-center justify-center'>
    <h1 className='text-5xl font-bold text-center py-5  '> Sign in<span className='text-[#3AB397]'> Account</span> </h1>

        <input type="email" placeholder='email' required className='rounded border-2 py-3 px-2 m-2 w-[90%] ' onChange={(e)=>setemail(e.target.value)} />
        <input type="password" placeholder='password' required className='rounded border-2 py-3 px-2 m-2 w-[90%]' onChange={(e)=>setpassword(e.target.value)}/>
<p>
  Don,t have an account
  <button type='button'
    className='text-[#3AB397] font-bold cursor-pointer'
    onClick={() => { navigate("/") }}
  >
    Signup
  </button>
</p>

        <button  className='rounded border-2 font-bold py-3 px-3 text-black w-[80%] cursor-pointer bg-[#3AB397] my-2 text-white rounded-3xl border-2 '>Signin</button>

     </form>
  
    </div>
  )
}

export default Signin
