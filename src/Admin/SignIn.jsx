import { Link } from "react-router-dom";
import Header from "../Partials/Header";
import NavBar from "../Partials/NavBar";

const SignUp = () => {
  return (
    <>
      <Header>
        <NavBar>
          <Link to={"/"}>Home</Link>
          <Link to={"/admin/login"}>Log In</Link>
        </NavBar>
      </Header>
      {/* Auth Form */}
      <div className="auth_form">
        <h1 className="form_title page_title">Sign Up</h1>
        <input
          type="text"
          name="user_name"
          id="user_name"
          className="user_name"
          placeholder="Enter Your User Name Here"
        />
        <input
          type="email"
          name="email"
          id="email"
          className="email"
          placeholder="Enter Your Email Here"
        />
        <input
          type="password"
          name="password"
          id="password"
          className="password"
          placeholder="Enter Your Password Here"
        />
        <input
          type="submit"
          value="Sign Up"
          onClick={(e) => {
            e.preventDefault();
          }}
        />
        <p className="redirector">
          Already Have An Account &nbsp;<Link to={"/admin/login"}>Log In</Link>
        </p>
      </div>
    </>
  );
};

export default SignUp;
