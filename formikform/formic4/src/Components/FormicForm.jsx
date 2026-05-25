import React from 'react'
import {Formik} from 'formik'
import * as Yup from 'yup'

function FormicForm() {

    let initialValues={
        email:"",
        password:""
    }
    
    const SignupSchema1 = Yup.object({
  email: Yup.string()
    .email("Invalid Email")
    .required("Email Required"),

  password: Yup.string()
    .min(8, "Minimum 8 characters")
    .required("Password Required")
})
  return (
    <div>
      <h1>formic form registration page</h1>
        <Formik 
        initialValues={initialValues}
        validationSchema={SignupSchema1}
        onSubmit={(values)=>(console.log(values.email,values.password))}
        >
            {({values,handleBlur,handleChange,handleSubmit,errors})=>(
                <form onSubmit={handleSubmit}>
                    <div>
                        <input type="email" 
                        name='email'
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.email}
                        />
                        {errors.email && <p>{errors.email}</p>}
                        
                        <input type="password" 
                         onChange={handleChange}
                        onBlur={handleBlur}
                        name='password'
                        value={values.password}
                        />
                        {errors.password && <p>{errors.password}</p>}

                        <button type='submit'>submit</button>
                    </div>
                </form>
            )}
        </Formik>
    </div>
  )
}

export default FormicForm
