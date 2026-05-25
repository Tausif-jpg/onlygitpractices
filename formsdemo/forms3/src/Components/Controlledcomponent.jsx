import React from 'react'
import { motion } from "framer-motion";
import { useState } from 'react'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Controlledcomponent() {

    const[name,setname]=useState('')
    const[email,setemail]=useState('')
    const[password,setpassword]=useState('')
    const[error,seterror]=useState({})

    const handleSubmit=(e)=>{
        e.preventDefault()
        
        if(name.trim() == '')
            {
                    seterror({...error,nameerror:'please enter the name'})
                    toast:("Error")
            }
            else if(!email.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/))
                {
                        seterror({...error,emailerror:'please enter propper email'})
                        toast:("Error")
                }
                else if(password.length < 8)
                    {
                            seterror({...error,passworderror:'please password length min 8',toast:error})
                            toast:("Error")
                        }
            else
                {
                    toast("form submit success")
                    seterror({})
                    console.log(name,email,password)
                    setemail('')
                    setname('')
                    setpassword('')
                }
    }
  return (
    <div>
    <motion.form
				initial={{ scale: 10 }}
				animate={{ scale: 1 }} 
                onSubmit={handleSubmit}
                
                >
                    <ToastContainer />
        <h1>registration form</h1>
        name  : 
        <input type="text"  placeholder='enter the name' value={name} onChange={(e)=>setname(e.target.value)}/>
        {error.nameerror && <p className=' text-xl text-red-400'>{error.nameerror}</p>}
        <br />
        email :
        <input type="email" placeholder='enter the email' value={email} onChange={(e)=>setemail(e.target.value)} />
        {error.emailerror && <p className=' text-xl text-red-400'>{error.emailerror}</p>}
        <br />
        password  :
        <input type="password" placeholder='enter the password' value={password} onChange={(e)=>setpassword(e.target.value)} />
        {error.passworderror && <p className=' text-xl text-red-400'>{error.passworderror}</p>}
        
        <br/>
        <button>submit</button>
    </motion.form>
  </div>
  )
}

export default Controlledcomponent
