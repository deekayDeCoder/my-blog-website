import { useNavigate } from "react-router-dom";

const NotFound = () => {

    const navigate = useNavigate()
  return (
    <>
      <div
        className="notfound_panel"
      >
        <h1 className="message title">Ooops!</h1>
        <h2 className="message body">Page Not Found</h2>
        <button className="back-to-home" onClick={()=> navigate('/')}>Back To Home</button>
      </div>
    </>
  );
};

export default NotFound;
