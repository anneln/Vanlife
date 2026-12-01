import { Fragment, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "../api";

export default function User() {
  const [loginFormData, setLoginFormData] = useState({
    email: "",
    password: "",
  });
  const location = useLocation();
  const [status, setStatus] = useState("nope");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    console.log(loginFormData);
    setStatus("submitting");
    async function signToAccount() {
      try {
        const data = await loginUser({
          email: loginFormData.email,
          password: loginFormData.password,
        });
        localStorage.setItem("loggedin", "true");
        localStorage.setItem("hostId", data.hostId);
        navigate("/host", { replace: true });
        console.log(data);
      } catch (err) {
        setError(err);
      } finally {
        setStatus("nope");
      }
    }
    signToAccount();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setLoginFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  return (
    <Fragment>
      <div className="user-page  page">
        {location.state?.message && (
          <h3 className="login-first">{location.state.message}</h3>
        )}
        <h1>Sign in to your account</h1>
        {error?.message && (
          <h3 className="error-message" role="alert">
            there were an error: {error.message}
          </h3>
        )}
        <form
          onSubmit={handleSubmit}
          className="form-user"
          aria-label="user sign in"
        >
          <div className="form-user">
            <label htmlFor="email" className="visually-hidden">
              Email address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder=" Email address"
              aria-label="email address"
              onChange={handleChange}
              value={loginFormData.email}
              required
            />

            <label htmlFor="password" className="visually-hidden">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder=" Password"
              autoComplete="current-password"
              aria-label="password"
              onChange={handleChange}
              value={loginFormData.password}
              required
            />
          </div>

          <button
            disabled={status === "submitting"}
            className="link-button find-btn"
            type="submit"
            value="Sign in"
          >
            {status === "nope" ? "Sign in" : "Loggin in..."}
          </button>
        </form>

        <p className="user-description-link">
          Don’t have an account?
          <span className="link-create-account"> Create one now</span>
        </p>
      </div>
    </Fragment>
  );
}
