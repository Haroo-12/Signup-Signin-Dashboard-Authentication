import React, { useState ,useEffect } from 'react'
import { supabase } from "../SupabaseCient";
import { createContext } from 'react'
export let ChangingContext = createContext()
const MaincontextProvider = (props) => {
    const [error ,seterror] = useState("")
const [image ,setimage] = useState("")
    const [userdata ,setuserdata] = useState(null)
    const [loading ,setloading] = useState(true)
    useEffect(() => {
    const getUser = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        seterror(error);
      } else {
        setuserdata(data.session);
      }
      setloading(false);
    };

    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setuserdata(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <div>
      <ChangingContext.Provider value={{  error ,seterror ,userdata ,setuserdata ,loading ,setloading ,image ,setimage}}>
      {props.children}
      </ChangingContext.Provider>
    </div>
  )
}

export default MaincontextProvider
