import React from 'react'
import { useState } from 'react'
import { motion } from "motion/react"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Controlled() {
const [name,setname]=useState('')
const [email,setmail]=useState('')
const [password,setpassword]=useState('')
const [error,seterror]=useState({})

const handleSubmit=(e)=>
    {
        e.preventDefault()

        if(name.trim() === '')
                    {
                       seterror({...error,nameerror:"please enter the name"})
                       toast('namerror')
                    }
                    else if(!email.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/))
                        {
                            seterror({...error,mailerror:"please enter propper mail"})
                            toast('mailerror')
                        }
                        else if(password.length < 8)
                            {
                                seterror({...error,passworderror:"lenth abov 8 of charecter"})
                                toast('passworderror')
                            }
                            else
                                {
                                    seterror({})
                                    toast('form submitted success full')
                                    console.log(name,email,password)
                                    setname('')
                                    setmail('')
                                    setpassword('')
                                }
}
return (
    <div>
        <motion.form
    initial={{ opacity: 0 }}
     whileInView={{ opacity: 1 }}
    onSubmit={handleSubmit}  >
        <ToastContainer />
      <input type="text" placeholder='enter your name please' value={name} onChange={(e)=>setname(e.target.value)} />
        <p>{error.nameerror}</p>
      <input type="email" placeholder='enter your gmail' value={email} onChange={(e)=>setmail(e.target.value)} />
        <p>{error.mailerror}</p>
      <input type="password" placeholder='enter the password' value={password} onChange={(e)=>setpassword(e.target.value)}/>
        <p>{error.passworderror}</p>
    <button>submit</button>
    </motion.form>
    </div>
  )
}

export default Controlled
