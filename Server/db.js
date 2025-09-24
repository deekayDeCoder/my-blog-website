const mongoose = require("mongoose");

const connectToDB = async (connectionString) => {
  await mongoose.connect(connectionString);
};

/**Defining DB Schema*/

const BlogsSchema = mongoose.Schema(
  {
    blogTitle: String,
    blogImage: String,
    blogBody: String,
  },
  { timestamps: true }
);

/**Defining Admin Schema*/

const AdminSchema = mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
  }
);

/**Defining Subscription Schema*/

const SubscriptionSchema = mongoose.Schema({
  email: String,
  signedNewsLetter: Boolean,
});

/**Defining Feedback Schema*/

const FeedBackSchema = mongoose.Schema({
  email: String,
  query: Array,
});

const Blogs = mongoose.model("Blogs", BlogsSchema);
const Admin = mongoose.model("Admin", AdminSchema);
const Subscription = mongoose.model("Subscription", SubscriptionSchema);
const FeedBack = mongoose.model("FeedBack", FeedBackSchema);

module.exports = { connectToDB, Blogs, Admin, Subscription, FeedBack };
