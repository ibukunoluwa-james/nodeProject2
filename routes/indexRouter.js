const { Router } = require('express');
const indexRouter = Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

indexRouter.post("/new", (req, res) => {
  const { name, message } = req.body;
  if (name && message) {
    messages.push({ user: name, text: message, added: new Date() });
    res.redirect("/");
  } else {
    res.render("form", { error: "Please fill in all fields." });
  }
});

module.exports = indexRouter;