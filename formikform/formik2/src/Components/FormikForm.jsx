import React from 'react'
import {Formik} from 'formik'
import  * as Yup from 'yup'

function FormikForm() {
let initialValues={
    email:"",
    password:""
}

const SignupSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email")
    .required("Required"),

  password: Yup.string()
    .min(8, "Minimum 8 characters required")
    .required("Required")
});




    return (
    <div>
        <Formik 
        initialValues={initialValues}
        validationSchema={SignupSchema}
       onSubmit={(values)=>{
        console.log(values.email,values.password)
       }}>

       {({values,handleBlur,handleChange,handleSubmit,errors})=>(
        <form onClick={handleSubmit}>
            <div>
                Email : 
                <input type="email"
                name="email"
               onBlur={handleBlur}
               onChange={handleChange}
                value={values.email}
                placeholder='enter mail'
                />

                password :          
                <input type="password" 
                name='password'
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.password}
                placeholder='enter the password'
                />

                <button type='submit'>submit</button>
            </div>
        </form>

       )}

        </Formik>
    </div>
  )
}

export default FormikForm
