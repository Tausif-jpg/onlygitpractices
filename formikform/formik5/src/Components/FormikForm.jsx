import React from 'react'
import { Formik } from 'formik'
import * as Yup from 'yup'

function FormikForm() {

    let initialValues = {
        email: "",
        password: ""
    }
    const SignupSchema = Yup.object({
        email: Yup.string()
            .email("Invalid Email")
            .required("Email Required"),

        password: Yup.string()
            .min(8, "Minimum 8 characters")
            .required("Password Required"),
    });


    return (
        <div>
            <Formik
                initialValues={initialValues}
                validationSchema={SignupSchema}
                onSubmit={(values) => { console.log(values.email, values.password) }}>
                {({ values, handleChange, handleSubmit, handleBlur, errors }) => (
                    <form onSubmit={handleSubmit}>
                        <div>
                            <input type="email" 
                            onChange={handleChange}
                            onBlur={handleBlur}
                            name='email'
                            required                            
                            />                
                            {errors.email && <p>{errors.email}</p>}   
                            <input type="text"
                            name='password'
                            onChange={handleChange}
                            onBlur={handleBlur} />
                            {errors.password && <p>{errors.password}</p>}
                            <button type='submit'>submit</button>
                        </div>
                    </form>
                )}








            </Formik>

        </div>
    )
}

export default FormikForm
