import React from 'react'
import { useState } from 'react'

function Controlled() {
const[name,setname]=useState('')
const[email,setemail]=useState('')
const[password,setpassword]=useState('')
const[errors,seterrors]=useState({})

const handlesubmit=(e)=>{
     e.preventDefault()

        if(name.trim()===' ')
            {
                seterrors({nameerrors:'name errors'})
            }
           else if(!email.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/))
                {
                    seterrors({emailerror:'not a valid mail'})
                }
                   else if(password.length < 8)
                        {
                            seterrors({pasworderror:'please lenth is minimum 8 char'})
                        }
           else
            {
                seterrors({})
                console.log(name,email,password)
                setname('')
                setpassword('')
                setemail('')
            }      
        
        }             
return (
    
        <form onSubmit={handlesubmit}>
        name :
      <input type="text"  placeholder='enter the name' value={name} onChange={(e)=>setname(e.target.value)}/>
        {errors.nameerrors && <p>{errors.nameerrors}</p>}
      <br />

       email : 
      <input type="text"  placeholder='enter email' value={email} onChange={(e)=>setemail(e.target.value)}/>
        {errors.emailerror && <p>{errors.emailerror}</p>}
      <br />

       password : 
      <input type="text"   placeholder='enter the password' value={password} onChange={(e)=>setpassword(e.target.value)}/>
        {errors.pasworderror && <p>{errors.pasworderror}</p>}
      <br />    

    <button>submit</button>
    </form>
    
  )
}

export default Controlled
