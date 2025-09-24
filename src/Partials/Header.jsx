import Logo from "../assets/logo.png";
const Header = (props) => {
  return (
    <div className="header">
      <div className="hero-brand">
        <img src={Logo} className="hero-logo" alt="Dev Deekay's Logo" />
        <h1 className="hero-name">Dev Deekay's Blog</h1>
      </div>
      <div className="nav">{props.children}</div>
    </div>
  );
};

export default Header;
