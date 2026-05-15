import { Link } from "react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { signInFormSchema, type SignInForm } from "../schemas/FormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { authenticate } from "../components/Authenticate";
import { useAuthStore } from "../stores/authStore";

const SignInPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInFormSchema),
  });

  const [loginError, setLoginError] = useState<string | null>(null);

  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  const onSubmit: SubmitHandler<SignInForm> = async (data) => {
    setLoginError(null);

    try {
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        setLoginError("Invalid email or password");
        return;
      }

      await authenticate(setIsAuthenticated);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="sign-up-container">
      <h3 className="sign-up-title">Log in Account</h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="sign-up-form">
          <div className="sign-up-fields">
            <label htmlFor="email">E-mail:</label>
            <input
              {...register("email")}
              type="email"
              name="email"
              id="email"
              placeholder="Enter e-mail"
              autoComplete="email"
            />
            {errors.email && (
              <div className="error-message">{errors.email.message}</div>
            )}
          </div>

          <div className="sign-up-fields">
            <label htmlFor="password">Password:</label>
            <input
              {...register("password")}
              type="password"
              name="password"
              id="password"
              placeholder="Enter password"
              autoComplete="new-password"
            />
            {errors.password && (
              <div className="error-message">{errors.password.message}</div>
            )}
          </div>

          <button disabled={isSubmitting} className="sign-up-button">
            {isSubmitting ? "Signing in..." : "Log in"}
          </button>

          {loginError && (
            <p className="error-message login-error-message">{loginError}</p>
          )}

          <div className="no-account">
            <p>No account yet?</p>
            <Link to="/signup">
              <span>Get started</span>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignInPage;
