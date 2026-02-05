import React, { useContext, useEffect, useState } from 'react'
import {createClient} from "@supabase/supabase-js"
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
// import { EnvelopeIcon, LockClosedIcon } from '@heroicons/react/24/solid'
import { ChangingContext } from '../Maincontext/Maincontext'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../SupabaseCient'

const Signup = () => {
    const navigate = useNavigate()
      const [password , setpassword] = useState("")
            const [email ,setemail] = useState("")
            const [name ,setname] = useState("")
            const [fatherName ,setfathername] = useState("")
            const [image ,setimage] = useState(null)
const { userdata ,setuserdata , error ,seterror} = useContext(ChangingContext)
  
async function handleSignup(e) {
  e.preventDefault()
  let {data ,error} = await supabase.auth.signUp({
    email : email,
    password : password,
    options: {
    data: {
      name: name,
      fatherName: fatherName
    }
  }

  }) 
if (error) {
  seterror(error)

  const msg = error?.message || error?.statusText || ""
 if (error.message.includes("already registered")) {
    alert("Email already registered! Please Signin with a different email.")
  }

  return  
}


  else{
                     

             setemail("")
            setpassword("")
            

  }


const user = data?.user
 


if (image) {
  const fileExt = image.name.split('.').pop()
  const filePath = `${user.id}.${fileExt}`

  const { error: uploadError } = await supabase
    .storage
    .from("avatars")
    .upload(filePath, image, { upsert: true })

  if (uploadError) {
    console.log(uploadError)
    return
  }
   const { data: publicData } = supabase.storage.from("avatars").getPublicUrl(filePath)
  const imageUrl = publicData.publicUrl
 await supabase.auth.updateUser({
    data: { avatar: imageUrl }
  })


}

navigate("/signin")

}

  return (
    <div className='w-[100%] flex-col flex-col-reverse sm:flex-col lg:flex-row  flex items-center' style={{minHeight: "100vh", overflowY: "auto" }}>
   <div className="w-[100%] sm:w-[100%] lg:w-[35%]  bg-[#3AB397] h-[100vh] flex justify-center flex-col items-center">
    <h1 className='text-5xl font-bold text-center  text-white'>Welcome Back!</h1>
    <p className='text-center text-white font-medium p-6 '>To keep connect wit us please <br />signup with personal info</p>
        <button  className='rounded-3xl border-2 border-amber-50 font-bold py-3 px-3 w-[40%] my-2 text-white' onClick={()=>{navigate("/signin")}}>Signin</button>

   </div>
   <div className=" w-[100%] sm:w-[100%] lg:w-[65%]  ">
    <h1 className='text-5xl font-bold text-center  '> Create<span className='text-[#3AB397]'> Account</span> </h1>
      <form  onSubmit={handleSignup} className='w-[100%] flex flex-col items-center justify-center py-10'>
        <div className="input-wrapper">
                  <FaEnvelope className="icon" />
        <input type="email" placeholder='email' required className='rounded border-2 py-3 px-2 m-2 w-[100%]' onChange={(e)=>setemail(e.target.value)} />
        </div>
        <div className="input-wrapper">
         <FaLock className="icon"  />
        <input type="password" placeholder='password' required className='rounded border-2 py-3 px-2 m-2 w-[100%]' onChange={(e)=>setpassword(e.target.value)}/>
</div>
<div className="input-wrapper">
  <FaUser className='icon'/>
        <input type="text" placeholder='name' className='rounded border-2 py-3 px-2 m-2 w-[100%]' required onChange={(e)=> setname(e.target.value)} />

</div>
<div className="input-wrapper">
   <FaUser className='icon'/>
        <input type="text" placeholder='fname' className='rounded border-2 py-3 px-2 m-2 w-[100%]' required onChange={(e)=> setfathername(e.target.value)} />
</div>
<div className="input-wrapper">
  
        <input type="file" accept='image/*'required className="rounded border-2 py-3 px-2 m-2 w-[100%] " onChange={(e)=>setimage(e.target.files[0])} />

  </div>
  <p>are you already registered? 
    <button
  type="button"
  className='text-[#3AB397] font-bold cursor-pointer'
  onClick={() => navigate("/signin")}
>
  Signin
</button>

  </p>
        <button  className='rounded-3xl border-2 font-bold py-3 px-3 w-[40%] my-2'>Signup</button>
        {error && <p>{error.message}</p>}
     </form>
   </div>
    </div>
  )
}

export default Signup
