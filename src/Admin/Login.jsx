import { Link } from "react-router-dom";
import Header from "../Partials/Header";
import NavBar from "../Partials/NavBar";


const Login = () => {
  return (
    <>
      <Header>
        <NavBar>
          <Link to={"/"}>Home</Link>
          <Link to={"/admin/signup"}>Sign Up</Link>
        </NavBar>
      </Header>
            {/* Auth Form */}
            <div className="auth_form">
        <h1 className="form_title page_title">Log In</h1>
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
        <input type="submit" value="Log In" onClick={e =>{
            e.preventDefault()
        }} />
        <p className="redirector">Don't Have An Account &nbsp;<Link to={"/admin/signup"}>Sign Up</Link></p>
      </div>
    </>
  );
};

export default Login;