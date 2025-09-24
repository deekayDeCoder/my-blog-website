import { useEffect, useState } from "react";
import validator from "validator";
import Header from "./Partials/Header";
import NavBar from "./Partials/NavBar";
import Blog from "./Partials/Blog";
import SearchBar from "./SearchBar";

const Home = () => {
  const [email, setEmail] = useState("");
  const [newsLetter, setNewsLetter] = useState(false);

  useEffect(() => {}, []);

  return (
    <>
      <Header>
        <NavBar>
          <button
            className="search-btn"
            onClick={() => {
              document.querySelector(".search-panel").classList.toggle("hide");
            }}
          >
            {" "}
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-search"
                viewBox="0 0 16 16"
              >
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
              </svg>
            </span>
          </button>
          <button
            className="mode-btn"
            onClick={(e) => {
              e.currentTarget
                .querySelector('.night').classList.toggle('hide')
              e.currentTarget
                .querySelector('.day  ').classList.toggle('hide')
            }}
          >
            {" "}
            <span className="night">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-moon"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M14.53 10.53a7 7 0 0 1-9.058-9.058A7.003 7.003 0 0 0 8 15a7.002 7.002 0 0 0 6.53-4.47z"
                />
              </svg>
            </span>
            <span className="day hide">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-sun"
                viewBox="0 0 16 16"
              >
                <path d="M3.5 8a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0z" />
                <path d="M8.202.28a.25.25 0 0 0-.404 0l-.91 1.255a.25.25 0 0 1-.334.067L5.232.79a.25.25 0 0 0-.374.154l-.36 1.51a.25.25 0 0 1-.282.188l-1.532-.244a.25.25 0 0 0-.286.286l.244 1.532a.25.25 0 0 1-.189.282l-1.509.36a.25.25 0 0 0-.154.374l.812 1.322a.25.25 0 0 1-.067.333l-1.256.91a.25.25 0 0 0 0 .405l1.256.91a.25.25 0 0 1 .067.334L.79 10.768a.25.25 0 0 0 .154.374l1.51.36a.25.25 0 0 1 .188.282l-.244 1.532a.25.25 0 0 0 .286.286l1.532-.244a.25.25 0 0 1 .282.189l.36 1.508a.25.25 0 0 0 .374.155l1.322-.812a.25.25 0 0 1 .333.067l.91 1.256a.25.25 0 0 0 .405 0l.91-1.256a.25.25 0 0 1 .334-.067l1.322.812a.25.25 0 0 0 .374-.155l.36-1.508a.25.25 0 0 1 .282-.19l1.532.245a.25.25 0 0 0 .286-.286l-.244-1.532a.25.25 0 0 1 .189-.282l1.508-.36a.25.25 0 0 0 .155-.374l-.812-1.322a.25.25 0 0 1 .067-.333l1.256-.91a.25.25 0 0 0 0-.405l-1.256-.91a.25.25 0 0 1-.067-.334l.812-1.322a.25.25 0 0 0-.155-.374l-1.508-.36a.25.25 0 0 1-.19-.282l.245-1.532a.25.25 0 0 0-.286-.286l-1.532.244a.25.25 0 0 1-.282-.189l-.36-1.509a.25.25 0 0 0-.374-.154l-1.322.812a.25.25 0 0 1-.333-.067L8.203.28zM8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z" />
              </svg>
            </span>
          </button>
          <button
            className="categories-btn"
            onClick={() => {
              document
                .querySelector(".blogCategories")
                .classList.toggle("hide");
            }}
          >
            Categories
          </button>
          <button
            className="sub-btn"
            onClick={() => {
              document
                .querySelector(".subscription_panel")
                .classList.toggle("hide");
            }}
          >
            Subscribe
          </button>
        </NavBar>
      </Header>
      <SearchBar isCategoriesPresent={true} />
      {/* Blog Categories */}
      <div className="blogCategories hide">
        <h1 className="title">Blog Categories</h1>
        <div className="categories">
          <button className="category">Html</button>
          <button className="category">Css</button>
          <button className="category">JavaScript</button>
          <button className="category">React</button>
          <button className="category">Next.js</button>
          <button className="category">TypeScript</button>
          <button className="category">Front End</button>
          <button className="category">Node.js</button>
          <button className="category">Express</button>
          <button className="category">MongoDB</button>
          <button className="category">Back End</button>
          <button className="category">Cyber Security</button>
          <button className="category">Non Technical</button>
        </div>
      </div>
      {/* Blogs */}
      <Blog />
      {/* Subscription Form */}
      <div
        className="subscription_panel hide"
      >
        <div className="sub_form">
          <h2 className="panel_title">Subscription</h2>
          <input
            value={email}
            type="email"
            name="email"
            id="email"
            className="subscriber_email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />{" "}
          <br />
          <input
            value={newsLetter}
            type="checkbox"
            name="sign_news_letter"
            id="news_letter"
            className="news_letter"
            onChange={(e) => {
              setNewsLetter(e.target.checked);
            }}
          />
          <label
            htmlFor="news_letter"
            title="You Will be notified when ever we posted a new content"
          >
            Sign In To Our News Letter
          </label>
          <br />
          <input
            type="submit"
            className="subscribe_btn"
            value="Subscribe"
            onClick={(e) => {
              e.preventDefault();
              try {
                if (validator.isEmail(email)) {
                  alert(`${email} \n ${newsLetter}`);
                } else if (email === "")
                  alert("Email field cannot be empty! 🗑");
                else alert("Invalid email, please try a valid one ! ✍");
              } catch (error) {
                alert(error.message);
              } finally {
                setEmail("");
                setNewsLetter(false);
                document
                  .querySelector(".subscription_panel")
                  .classList.toggle("hide");
              }
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Home;
