


import { Link } from "react-router"


const SignUp = () => {
  return (

    <div className="sign-up-container">

        <h3 className="sign-up-title">Create Account</h3>

      <form>

        <div className="sign-up-form">

          <div className="sign-up-name">
            <div className="name-input">
                <label htmlFor="firstName">First Name:</label>
                <input type="text" name="firstName" id="firstName" placeholder="Enter first name" />
            </div>
            
            <div className="name-input">
                <label htmlFor="lastName">Last Name:</label>
                <input type="text" name="lastName" id="lastName" placeholder="Enter last name" />
            </div>
          </div>


          <div className="sign-up-fields">
            <label htmlFor="email">E-mail:</label>
            <input type="email" name="email" id="email" placeholder="Enter e-mail" autoComplete="email" />
          </div>

          
          <div className="sign-up-fields">
            <label htmlFor="phone">Phone number:</label>
            <input type="text" name="phone" id="phone" placeholder="Enter phone number" />
          </div>

         
         <div className="sign-up-fields">
            <label htmlFor="password">Password:</label>
            <input type="password" name="password" id="password" placeholder="Enter password" autoComplete="new-password"/>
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
