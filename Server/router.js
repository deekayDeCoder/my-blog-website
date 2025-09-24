const express = require("express");
const bcrypt = require("bcrypt");
const validator = require("validator");
const nodemialer = require("nodemailer");
const router = express();
const { Blogs, Admin, Subscription, FeedBack } = require("./db");

/** Declaring nodemailer transporter for sending emails to subscribers**/

const transporter = nodemialer.createTransport({
  host: "smtp.gmail.com",
  port: 456,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
  },
});

/** Defining mailSender function**/

const sendEmails = async (subscribers, content, blogTitle = "") => {
  const markup = `<p>${content}</p>`;
  try {
    await transporter.sendMail({
      from: "'deekaydecoder' <deekaydecoder@gmail.com>",
      to: subscribers,
      subject: blogTitle,
      text: content,
      html: markup,
    });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
};

/** Defining routes and their events**/

/***** ✔
 * GET - Home - Page
 * ****/

router.get("/", async (req, res) => {
  try {
    const blogs = await Blogs.find();
    return res.status(200).json({ data: blogs });
  } catch (error) {
    return res.status(500).json({ msg: error });
  }
});

/***** ✔
 * POST - Home - Page
 * ****/

router.post("/subscription", async (req, res) => {
  const { email, signedNewsLetter } = req.body;
  const subscriber = await Subscription.where("email").equals(email);

  try {
    if (subscriber.length) {
      return res.status(200).json({ msg: "User Already Subscribed" });
    }
    if (validator.isEmail(email)) {
      await Subscription.create({ email, signedNewsLetter });

      return res
        .status(200)
        .json({ msg: "You Have Successfully Subscribed To This Channel !" });
    } else {
      return res
        .status(200)
        .json({ msg: "Invalid Email ! \n Try Again With A Valid One" });
    }
  } catch (error) {
    return res.json({ msg: error.message });
  }
});

/***** ✔
 * GET - BlogReader - Page
 * ****/

router.get("/blogreader/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const targetBlog = await Blogs.where("_id").equals(id);
    if (targetBlog.length) {
      const recentBlogs = await Blogs.find().sort({ createdAt: -1 }).limit(4);
      return res.status(200).json({ data: targetBlog, recents: recentBlogs });
    } else {
      return res.status(404).json({ msg: "Blog Not Found" });
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
});

/***** ✔
 * POST - BlogReader-Send-Feedback - Page
 * ****/

router.post("/blogreader/feedback", async (req, res) => {
  const { email, query } = req.body;
  const feedbackSender = await FeedBack.where("email").equals(email);
  console.log(feedbackSender.query);
  try {
    if (feedbackSender.length) {
      await feedbackSender.push(query);
      return res.status(200).json({
        msg: "Feedback Appended Successfully",
        feebacks: await FeedBack.find(),
      });
    } else {
      FeedBack.create({ email, query });
      return res.status(200).json({ msg: "Feedback Submitted Successfully" });
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
});

/***** ✔
 * GET - Admin/feedback - Page
 * ****/

router.get("/admin/feedback", async (req, res) => {
  try {
    const feebacks = await FeedBack.find();
    return res.status(200).json({ data: feebacks });
  } catch (error) {
    return res.status(500).json({ msg: error });
  }
});

/***** ✔
 * GET - Admin/view and Send-feedback-Reply - Page
 * ****/

router.post("/admin/feedback/reply", async (req, res) => {
  const { receiver, response } = req.body;
  try {
    if (receiver !== "Anonymous" && validator.isEmail(receiver)) {
      /*Send Response to the feedback sender in form of email*/
      sendEmails(receiver, response)
        .then(() => {
          return res.status(200).json({ msg: "Reply Sent Successfully" });
        })
        .catch((error) => {
          return res.status(200).json({ msg: error.message });
        });
    } else {
      return res.status(200).json({ data: feebacks });
    }
    const feebacks = await FeedBack.find();
    return res.status(200).json({ data: feebacks });
  } catch (error) {
    return res.status(500).json({ msg: error });
  }
});

/***** ✔
 * GET - Admin - Page
 * ****/

router.get("/admin", async (req, res) => {
  try {
    const blogs = await Blogs.find();
    return res.status(200).json({ data: blogs });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
});

/*****
 * POST - Admin - Page
 * ****/

router.post("/admin", async (req, res) => {
  res.json("");
});

/***** ✔
 * POST - Admin/Create - Page
 * ****/

router.post("/admin/create", async (req, res) => {
  const { blogTitle, blogBody, blogImage } = req.body;

  const blog = await Blogs.where("blogTitle").equals(blogTitle.toLowerCase());

  try {
    if (blog.length) {
      return res.status(200).json({ msg: "Blog Already Exist" });
    } else {
      await Blogs.create({
        blogTitle,
        blogImage,
        blogBody,
      });
      return res.status(201).json({ msg: "Blog Created Successfully" });
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
});

/***** ✔
 * POST - Admin/Edit-Post - Page
 * ****/

router.put("/admin/edit-blog/:id", async (req, res) => {
  const { blogTitle, blogBody, blogImage } = req.body;
  const id = req.params.id;
  const blog = await Blogs.where("_id").equals(id);

  try {
    if (blog.length) {
      await Blogs.findByIdAndUpdate(id, {
        blogTitle: blogTitle,
        blogImage: blogImage,
        blogBody: blogBody,
      });
      return res
        .status(200)
        .json({ msg: "Blog Updated Successfully", data: blog });
    } else {
      return res.status(404).json({ msg: "Blog Not Found" });
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
});

/***** ✔
 * POST - Admin/Delete-Post - Page
 * ****/

router.delete("/admin/delete-blog/:id", async (req, res) => {
  const id = req.params.id;
  const blog = await Blogs.where("_id").equals(id);
  try {
    if (blog.length) {
      await Blogs.deleteOne({ _id: id });
      return res.status(200).json({ msg: "Blog Deleted SUccessfully" });
    } else {
      return res.status(404).json({ msg: "Blog Not Found !" });
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
});

/*****
 * POST - Admin/newsletter - Page
 * ****/

router.post("/admin/newsletter", async (req, res) => {
  const { content, blogTitle } = req.body;
  const subscribers = await Subscription.find();

  try {
    if (subscribers.length) {
      subscribers.forEach((subscriber) => {
        if (validator.isEmail(subscriber.email)) {
          sendEmails(subscriber, content, blogTitle)
            .then(() => {})
            .catch((error) => {});
        }
      });
    } else {
    }
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
});

/***** ✔
 * POST - Admin/Login - Page
 * ****/

router.post("/admin/login", async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.where("email").equals(email);

  try {
    if (admin.length) {
      if (admin.email === email && bcrypt.compare(password, admin.password)) {
        return res.status(200).json({ msg: "Login Successfull" });
      } else {
        return res.status(200).json({
          msg: "Invalid Email Or Password ! \n Try Again With A Valid One",
        });
      }
    } else {
      return res.status(404).json({ msg: "User Doesn't Exist" });
    }
  } catch (error) {
    console.log(error);
    return res.json({ msg: error.message });
  }
});

/***** ✔
 * POST - Admin/SignUp - Page
 * ****/

router.post("/admin/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const admin = await Admin.where("email").equals(email);
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    if (admin.length) {
      return res.status(200).json({ msg: "User Already Exist" });
    } else {
      await Admin.create({
        name,
        email,
        password: hashedPassword,
      });
      return res.status(200).json({ msg: "User Created Successfully" });
    }
  } catch (error) {
    console.log(error);
    return res.json({ msg: error.message });
  }
});

module.exports = { router };
