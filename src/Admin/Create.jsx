import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../Partials/Header";
import NavBar from "../Partials/NavBar";

const Create = () => {
  const [image, setImage] = useState(null);
  // const [blog, setBlog] = useState({});

  return (
    <>
      <Header>
        <NavBar>
          <Link to={"/admin"}>DashBoard</Link>
          <Link to={"/admin/mail"}>Mail</Link>
          <Link to={"/admin/feedback"}>FeedBack</Link>
        </NavBar>
      </Header>
      <div className="blog_creator">
        <h3 className="page_title">Create New Blog</h3>
        <div className="create_form">
          <select
            name="blog_category"
            id="blog_category"
            className="blog_category"
          >
            <option>Choose Blog Category</option>
            <option value={"html"}>Html</option>
            <option value={"css"}>Css</option>
            <option value={"javascript"}>JavaScript</option>
            <option value={"react"}>React</option>
            <option value={"next.js"}>Next.js</option>
            <option value={"typescript"}>TypeScript</option>
            <option value={"frontend"}>Front End</option>
            <option value={"node.js"}>Node.js</option>
            <option value={"express"}>Express</option>
            <option value={"mongodb"}>MongoDB</option>
            <option value={"backend"}>Back End</option>
            <option value={"cyber-security"}>Cyber-Security</option>
            <option value={"non-technical"}>Non-Technical</option>
          </select>
          <div className="image_chooser_panel">
            <div className="chooser_panel">
              <input
                type="file"
                name="blog_image"
                accept="image/*"
                id="blog_image"
                onChange={(e) => {
                  const file = e.target.files[0];
                  const reader = new FileReader();
                  reader.onloadstart = (e) => {
                    console.log(e);
                    console.log(file);
                    console.log(image);
                    setImage(reader.result);
                    reader.readAsDataURL(file);
                  };
                  if (file) {
                    document.querySelector(
                      ".img_preview"
                    ).style.background = `url(${image})`;
                    document.querySelector(
                      ".img_preview"
                    ).style.backgroundRepeat = `no-repeat`;
                    document.querySelector(
                      ".img_preview"
                    ).style.backgroundPosition = `center`;
                    document.querySelector(
                      ".img_preview"
                    ).style.backgroundSize = `contain`;
                  }
                }}
              />
              <span className="image_upload_btn">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="bi bi-image"
                  viewBox="0 0 16 16"
                >
                  <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                  <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z" />
                </svg>
              </span>
            </div>
            <div className="img_preview">
              {/* <img src={image} alt="" className="img_preview" /> */}
            </div>
          </div>
          <input
            type="text"
            name="blog_title"
            id="blog_title"
            className="blog_title"
            placeholder="Write The Blog Title Here"
          />
          <textarea
            name="blog_body"
            className="blog_body"
            id="blog_body"
            placeholder="Write The Blog Content Here"
          ></textarea>
          <input
            type="submit"
            value="Submit"
            className="submit_blog"
            id="submit_blog"
          />
        </div>
      </div>
    </>
  );
};

export default Create;
