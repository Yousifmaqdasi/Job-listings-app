import { Link } from "react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { signUpformSchema, type SignUpForm } from "../schemas/FormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { authenticate } from "../components/Authenticate";
import { useAuthStore } from "../stores/authStore";

const SignUpPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpForm>({
    resolver: zodResolver(signUpformSchema),
  });

  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  const onSubmit: SubmitHandler<SignUpForm> = async (data) => {
    try {
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Sign up failed");
      }

      await authenticate(setIsAuthenticated);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="sign-up-container">
      <h3 className="sign-up-title">Create Account</h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="sign-up-form">
          <div className="sign-up-name">
            <div className="name-input">
              <label htmlFor="firstName">First Name:</label>
              <input
                {...register("firstName")}
                type="text"
                id="firstName"
                placeholder="Enter first name"
              />
              {errors.firstName && (
                <div className="error-message">{errors.firstName.message}</div>
              )}
            </div>

            <div className="name-input">
              <label htmlFor="lastName">Last Name:</label>
              <input
                {...register("lastName")}
                type="text"
                id="lastName"
                placeholder="Enter last name"
              />
              {errors.lastName && (
                <div className="error-message">{errors.lastName.message}</div>
              )}
            </div>
          </div>

          <div className="sign-up-fields">
            <label htmlFor="email">E-mail:</label>
            <input
              {...register("email")}
              type="email"
              id="email"
              placeholder="Enter e-mail"
              autoComplete="email"
            />
            {errors.email && (
              <div className="error-message">{errors.email.message}</div>
            )}
          </div>

          <div className="sign-up-fields">
            <label htmlFor="phone">Phone number:</label>
            <input
              {...register("phoneNumber")}
              type="text"
              id="phone"
              placeholder="e.g. +46701234567"
            />
            {errors.phoneNumber && (
              <div className="error-message">{errors.phoneNumber.message}</div>
            )}
          </div>

          <div className="sign-up-fields">
            <label htmlFor="password">Password:</label>
            <input
              {...register("password")}
              type="password"
              id="password"
              placeholder="Enter password"
              autoComplete="new-password"
            />
            {errors.password && (
              <div className="error-message">{errors.password.message}</div>
            )}
          </div>

          <button disabled={isSubmitting} className="sign-up-button">
            {isSubmitting ? "Loading..." : "Register"}
          </button>

          <div className="have-account">
            <p>Already have an account?</p>
            <Link to="/signin">
              <span>Sign in</span>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignUpPage;
