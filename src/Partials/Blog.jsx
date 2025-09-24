import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/Snow_white's Brochure.png";

const Blog = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      blogTitle: "The BootStrap 6 Features",
      blogCategory: "BootStrap",
      blogImage: Logo,
      blogBody: "Lorem, ipsum dolor aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 2,
      blogTitle: "my first day at kano poly as a sofware engineering student",
      blogCategory: "non-technical",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 3,
      blogTitle: "My day in Huda University as a Cyber Security Student",
      blogCategory: "non-technical",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 4,
      blogTitle: "Html5 new syntax to ease developement",
      blogCategory: "Html",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 5,
      blogTitle: "Next.js is the most adapting front end technology today",
      blogCategory: "next.js",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 6,
      blogTitle: "Will Deno tanish the node.js eco system",
      blogCategory: "Back End",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 7,
      blogTitle: "ReDos attack Demystefied",
      blogCategory: "Cyber Security",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 8,
      blogTitle: "Css 3 hasincoporated a nesting feature",
      blogCategory: "Css",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 9,
      blogTitle: "Node.js launches a new update on async/await",
      blogCategory: "Node.js",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
    {
      id: 10,
      blogTitle: "The React 16 Features",
      blogCategory: "React",
      blogImage: Logo,
      blogBody:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe neque, placeat libero est rem perspiciatis culpa dolores dignissimos itaque sequi nihil quod quis obcaecati quasi eveniet aliquam quos minima aperiam.",
      blogDate: "Monday 2 August 2025 12:00 am",
    },
  ]);
  // const [blogs, setBlogs] = useState([]);

  // useEffect(() => {
  //   setBlogs(JSON.parse(localStorage.getItem("Blogs")));
  //   setTimeout(() => {
  //     console.log();
  //   }, 1000);
  // localStorage.setItem('Blogs',JSON.stringify(blogs))
  // }, []);

  return (
    <>
      <h1 className="page_title home_page">Blogs</h1>
      {blogs.map((blog) => (
        <div key={blog.id} className="blog">
          <h3 className="blog_title">{blog.blogTitle}</h3>
          <span className="blog_category">{blog.blogCategory}</span>
          <img
            src={`${blog.blogImage}`}
            alt="Sample Image"
            className="blog_image"
          />
          <h4 className="blog_body">
            {blog.blogBody.length > 50 ? (
              <>
                <p>
                  {`${blog.blogBody.slice(0, 100)} ...`}
                  <button
                    className="read_more"
                    onClick={() => {
                      navigate(`/blog-reader/${blog.id}`);
                    }}
                  >
                    Read More
                  </button>
                </p>
              </>
            ) : (
              blog.blogBody
            )}
          </h4>
          <h5 className="blog_detail">
            by <span className="blog_author">Dev Deekay </span> @{" "}
            <span className="blog_date">{blog.blogDate}</span>
          </h5>
        </div>
      ))}
    </>
  );
};

export default Blog;
