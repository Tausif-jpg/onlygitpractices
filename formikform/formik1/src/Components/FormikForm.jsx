import React from 'react'
import { Formik } from 'formik';
import * as Yup from 'yup';
function FormikForm() {
    var initialValues={
    email:"",
    password:""
}
const SignupSchema = 
    Yup.object().shape({
        email:Yup.string().email("invalid emal").required("Requerd"),
        password:Yup.string().min(8,"minimum 8 charecter requerd").required("Requerd")
    })
  return (
    <div>
            <h1>basic sighnup schema</h1>
            <Formik
            initialValues={initialValues}
            validationSchema={SignupSchema}
            onSubmit={
                (values)=>console.log(values.email,values.password)
            }>
                {({values,handleChange,handleBlur,handleSubmit,errors})=>(
                    <form onSubmit={handleSubmit}>
                        <div>
                            <input 
                            type="email" 
                            name="email"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.email}
                            />
                            {errors.email && <p>{errors.email}</p>}
                            
                            <input 
                            type="password" 
                            name="password"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.password}
                            />
                            {errors.password && <p>{errors.password}</p>}

                            <button type="submit" >submit</button>

                        </div>
                    </form>
                )}




            </Formik>
    </div>
  )
}





export default FormikForm