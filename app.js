// const express = require("express");
// const mongoose = require("mongoose");
// const userModel = require("./usermodel");

// const app = express();

// // MongoDB connection
// mongoose.connect("mongodb://127.0.0.1:27017/mongopractice")
//   .then(() => console.log("mongoose connected"))
//   .catch(err => console.log(err));

// app.get("/", (req, res) => {
//   res.send("hello");
// });

// // Create
// app.get("/create", async (req, res) => {
//   try {
//     let createduser = await userModel.create({
//       name: "Taseer",
//       email: "fatimataseer@gmail.com",
//       username: "TASEER FATIMA",
//       age: 21,
//     });
//     res.send(createduser);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// // Update
// app.get("/update", async (req, res) => {
//   try {
//     let updateduser = await userModel.findOneAndUpdate(
//       { name: "Taseer" },
//       { name: "Ayesha" },
//       { new: true }
//     );
//     res.send(updateduser);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// // Read
// app.get("/read", async (req, res) => {
//   try {
//     let readuser = await userModel.find();
//     res.send(readuser);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// // Delete
// app.get("/delete", async (req, res) => {
//   try {
//     let deleteduser = await userModel.findOneAndDelete({ name: "Taseer" });
//     res.send(deleteduser);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// app.listen(3000, () => {
//   console.log("🚀 Server running on http://localhost:3000");
// });




const express = require('express');
const path = require('path');
const userModel = require('./models/user')
const app = express();

app.set("view engine", "ejs");  // <-- FIXED ✅

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", function (req, res) {
    res.render("index");  // looks for "views/index.ejs"
});

app.get("/read", async (req, res) => {
    let users = await userModel.find();
    res.render("read" , {users});  
});

app.get("/delete/:id", async (req, res) => {
    let users = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/read" );  
});

app.post("/update/:userid", async (req, res) => {
    let{name,email,image} = req.body;
    let user = await userModel.findOneAndUpdate({_id: req.params.userid},{name,email,image},{new:true});
    res.redirect("/read");  
});

app.get("/edit/:userid", async (req, res) => {
    let user = await userModel.findOne({_id: req.params.userid});
    res.render("edit",{user});  
});

app.post("/create", async (req, res)=> {
    let{name,email,image} = req.body;
    let createduser = await userModel.create({
        name,
        email,
        image
    })
    res.redirect("/read")
});


app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

