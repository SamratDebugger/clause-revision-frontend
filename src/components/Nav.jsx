import { Link } from "react-router";
import NavMenus from "./NavMenus";

export default function Nav() {
  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar  max-w-360 mx-auto px-5">
        <div className="navbar-start">
          <label
            htmlFor="my-drawer-2"
            aria-label="open sidebar"
            className="btn btn-square btn-ghost drawer-button md:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block h-6 w-6 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </label>
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal px-1">
            <NavMenus />
          </ul>
        </div>
        <div className="navbar-end gap-5">
          <Link to="/login">
            <button className="btn btn-success">Login</button>
          </Link>
          <Link to="/registration">
            <button className="btn btn-success">Get Started</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
