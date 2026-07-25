import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { Link, useLocation } from "react-router";

export default function UserForm() {
  const location = useLocation();
  const isRegistration = location.pathname === "/registration";
  const isLogin = location.pathname === "/login";
  const loginCheck = isLogin ? "login" : "Reset Password";
  const [isHidden, setIsHidden] = useState(true);

  return (
    <form>
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <h2 className=" text-center text-2xl font-bold">
          {isRegistration ? "Registration" : loginCheck}
        </h2>
        {isRegistration && (
          <>
            <label className="label">Username</label>
            <input
              type="text"
              className="input"
              placeholder="ex: Samrat Mufty"
            />
          </>
        )}

        <label className="label">Email</label>
        <input type="email" className="input" placeholder="Email" />
        {isLogin || isRegistration ? (
          <>
            <label className="label">Password </label>
            <label className="input" htmlFor="password">
              <input
                type={isHidden ? "password" : "text"}
                placeholder="Password"
              />
              <button
                type="button"
                onClick={() => setIsHidden(!isHidden)}
                className="cursor-pointer"
              >
                {isHidden ? <FaEye /> : <FaEyeSlash />}
              </button>
            </label>
          </>
        ) : (
          ""
        )}
        {isLogin && (
          <>
            <Link to="/forget" className="link link-hover link-success">
              Forget Password
            </Link>
          </>
        )}

        <button type="submit" className="btn btn-neutral mt-4">
          {isRegistration ? "Registration" : loginCheck}
          <FaArrowRight />
        </button>
        <p>
          {" "}
          {isRegistration ? (
            <>
              Already have An Account?{" "}
              <Link className="link link-hover link-success" to="/login">
                Login Here
              </Link>
            </>
          ) : isLogin ? (
            <>
              Don't have An Account?{" "}
              <Link className="link link-hover link-success" to="/registration">
                Register Now
              </Link>
            </>
          ) : (
            ""
          )}
        </p>
      </fieldset>
    </form>
  );
}
