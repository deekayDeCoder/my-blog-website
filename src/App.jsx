import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Create from "./Admin/Create";
import DashBoard from "./Admin/DashBoard";
import Mail from "./Admin/Mail";
import Home from "./Home";
import NotFound from "./NotFound";
import FeedBack from "./Admin/FeedBack";
import BlogEditor from "./Admin/BlogEditor";
import Login from "./Admin/Login";
import SignUp from "./Admin/SignIn";
import BlogReader from "./BlogReader";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* <DashBoard /> */}
          <Route path="/" element={<Home />} />
          <Route path="/blog-reader/:id" element={<BlogReader />} />
          <Route path="/admin" element={<DashBoard />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/signup" element={<SignUp />} />
          <Route path="/admin/create" element={<Create />} />
          <Route path="/admin/mail" element={<Mail />} />
          <Route path="/admin/edit-blog/:id" element={<BlogEditor />} />
          <Route path="/admin/feedback" element={<FeedBack />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
