


import { Link } from "react-router"


const SignIn = () => {
  return (

    

    <div className="sign-up-container">

        <h3 className="sign-up-title">Log in Account</h3>

      <form>

        <div className="sign-up-form">

          <div className="sign-up-fields">
            <label htmlFor="email">E-mail:</label>
            <input type="email" name="email" id="email" placeholder="Enter e-mail" autoComplete="email" />
          </div>

         
         <div className="sign-up-fields">
            <label htmlFor="password">Password:</label>
            <input type="password" name="password" id="password" placeholder="Enter password" autoComplete="new-password"/>
         </div>


          <button className="sign-up-button">Log in</button>
          
          <div className="no-account">
            <p>No account yet?</p>
            <Link to='/signup'><span>Get started</span></Link>
          </div>


        </div>
      </form>

    </div>
  )
}

export default SignIn




