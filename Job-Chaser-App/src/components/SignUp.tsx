


import { Link } from "react-router"
import {useForm, type SubmitHandler} from 'react-hook-form'
import { validateForm } from "../schemas/FormSchema";


type FormFields = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string
  password: string
}


const SignUp = () => {

  const {register, handleSubmit} = useForm<FormFields>()

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    const result = validateForm(data)

    if(!result.success) {
      console.log(result.error.issues) 
      return
    }

    console.log(data)
  }

 

  return (
    

    <div className="sign-up-container">

        <h3 className="sign-up-title">Create Account</h3>

      <form onSubmit={handleSubmit(onSubmit)}>

        <div className="sign-up-form">

          <div className="sign-up-name">
            <div className="name-input">
              <label htmlFor="firstName">First Name:</label>
              <input {...register('firstName')} type="text" id="firstName" placeholder="Enter first name" />
            </div>
            
            <div className="name-input">
              <label htmlFor="lastName">Last Name:</label>
              <input {...register('lastName')} type="text" id="lastName" placeholder="Enter last name" />
            </div>
          </div>


          <div className="sign-up-fields">
            <label htmlFor="email">E-mail:</label>
            <input {...register('email')} type="email" id="email" placeholder="Enter e-mail" autoComplete="email" />
          </div>

          
          <div className="sign-up-fields">
            <label htmlFor="phone">Phone number:</label>
            <input {...register('phoneNumber')} type="text" id="phone" placeholder="e.g. +46701234567" />
          </div>

         
         <div className="sign-up-fields">
            <label htmlFor="password">Password:</label>
            <input {...register('password')} type="password" id="password" placeholder="Enter password" autoComplete="new-password"/>
         </div>


          <button className="sign-up-button">Register</button>
          
          <div className="have-account">
            <p>Already have an account?</p>
            <Link to='/signin'><span>Sign in</span></Link>
          </div>


        </div>
      </form>

    </div>

  );
};

export default SignUp;
