import { Link } from "react-router-dom";
import Header from "../Partials/Header";
import NavBar from "../Partials/NavBar";


const FeedBack = () => {
  return (
    <>
      <Header>
        <NavBar>
        <Link to={"/admin"}>DashBoard</Link>
          <Link to={"/admin/create"}>Create</Link>
          <Link to={"/admin/mail"}>Mail</Link>
        </NavBar>
      </Header>
    </>
  );
};

export default FeedBack;
