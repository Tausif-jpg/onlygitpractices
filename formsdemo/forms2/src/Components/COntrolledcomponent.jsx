import React from 'react'
import { useState } from 'react'

function COntrolledcomponent() {
    const [name, setname] = useState('')
    const [email, setmail] = useState('')
    const [password, setpassword] = useState('')
    const [errors, seterrors] = useState({})

    const handleSubmit = (e) => {
        e.preventDefault()
        if (name.trim()==='') {
            seterrors({nameerrors:"please enter the name"})
        }
        else if(!email.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/))
        {
            seterrors({emailerror:"enter propper mail"})
        }
        else if(password.length < 8)
            {
                seterrors({passwordError:"minimum 8 latter"})
            }
            else
            {
                console.log('form submitted successfull')
                seterrors({})
                console.log(name,email,password)
                setname('')
                setmail('')
                setpassword('')
            }
    }
    return (
        <form onSubmit={handleSubmit}>
            <p> name : </p>
            <input type="text" placeholder='enter the name' value={name} onChange={(e) => setname(e.target.value)} />
                {errors.nameerrors && <p>{errors.nameerrors}</p>}
            <br />
            <p>email : </p>
            <input type="email" placeholder='enter your email' value={email} onChange={(e) => setmail(e.target.value)} />
                {errors.emailerror && <p>{errors.emailerror}</p>}
            <br />
            <p>password : </p>
            <input type="password" placeholder='enter your password' value={password} onChange={(e) => setpassword(e.target.value)} />
            {errors.passwordError && <p>{errors.passwordError}</p>}
            <br />
            <button>submit</button>
        </form>
    )
}
export default COntrolledcomponent
