// const express = require("express");
// const app = express();
// const path = require("path");
// const port = 8080;
// app.use(express.static(__dirname,"/public/js"));
// app.use(express.static(__dirname,"/public/css"));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "/views"));



// app.get("/", (req, res) => {
//     res.render("home.ejs");
// });

// // app.get("/ig/:username",(req,res)=>{
// //     const followers=["adam","bob","steve","abc"];
// //     let{username}=req.params;
// //     res.render("instagram.ejs",{username,followers})
// // });
// app.get("/ig/:username",(req,res)=>{
//     let {username}=req.params;
//     const instaData=require("./data.json");
//     const data=instaData[username];
//     if (data) {
        
//         res.render("instagram.ejs",{data});
//     }
//     else{
//         res.render("error.ejs");
//     }
    

    
// });
// app.get("/hello", (req, res) => {
//     res.send("hello");
// });

// app.get("/rolldice", (req, res) => {
//     let diceVal = Math.floor(Math.random() * 6) + 1;
//     res.render("rolldice.ejs", { diceVal});   
// });

// app.listen(port, () => {
//     console.log(`listening on port ${port}`);
// });


const express = require("express");
const app = express();
const path = require("path");
const port = 8080;

// ✅ Correct way to serve static files
app.use("/js", express.static(path.join(__dirname, "public/js")));
app.use("/css", express.static(path.join(__dirname, "public/css")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Home route
app.get("/", (req, res) => {
    res.render("home.ejs");
});

// Instagram route
app.get("/ig/:username", (req, res) => {
    let { username } = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
    if (data) {
        res.render("instagram.ejs", { data });
    } else {
        res.render("error.ejs");
    }
});

// Hello route
app.get("/hello", (req, res) => {
    res.send("hello");
});

// Roll dice route
app.get("/rolldice", (req, res) => {
    let diceVal = Math.floor(Math.random() * 6) + 1;
    res.render("rolldice.ejs", { diceVal });   
});

// Start server
app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});
