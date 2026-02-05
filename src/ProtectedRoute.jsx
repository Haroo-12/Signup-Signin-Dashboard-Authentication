import React from 'react'
import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { ChangingContext } from "./Maincontext/Maincontext"
const ProtectedRoute = ({children}) => {
     const { userdata ,loading } = useContext(ChangingContext)
  if (loading) return <p>Loading...</p>;
    if(!userdata){
        return <Navigate to='/signin' replace/>
    }
    return children

}

export default ProtectedRoute
