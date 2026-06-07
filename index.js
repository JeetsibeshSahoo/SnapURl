// const express = require("express");
// const {connectToMongoDB} = require("./connect");
// const URL = require("./models/url");
// const path = require("path");
// const cookieParser = require("cookie-parser");

// const urlRoute = require("./routes/url");
// const staticRoute = require("./routes/staticRouter");
// const userRoute = require("./routes/user");
// const { restrictToLoggedInUserOnly, checkAuth } = require("./middleware/auth");

// const app = express();
// const PORT = 8001;

// connectToMongoDB("mongodb://localhost:27017/short-url").then(() => console.log("MongoDB connected!"));

// // Telling express that i use EJS view engine
// app.set("view engine", "ejs");
// // Tell Express that where the ejs file are store
// app.set("views",path.resolve("./views"));

// app.use(express.json());
// app.use(express.urlencoded({extended : false}));  // parse the form data
// app.use(cookieParser()); // parse the cookie

// // app.get("/test", async(req, res) => {
// //     const allUrls = await URL.find({});
// //     return res.render("home", {
// //         urls: allUrls
// //     });
// // });


// app.use("/url", restrictToLoggedInUserOnly, urlRoute);
// // +++++++++++++++++
// app.use("/", checkAuth, staticRoute);
// app.use("/user", userRoute);

// app.get("/url/:shortId", async(req,res) => {
//     const shortId = req.params.shortId;
//     const entry = await URL.findOneAndUpdate(
//         {
//             shortId
//         },
//         {
//             $push: {
//                 visitHistory: {
//                     timestamp: Date.now()
//                 }
//             }
//         }
//     );
//     res.redirect(entry.redirectURL);
// });


// app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));


const express = require("express");
const {connectToMongoDB} = require("./connect");
const URL = require("./models/url");
const path = require("path");
const cookieParser = require("cookie-parser");

const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const { checkForAuthentication, restrictTo } = require("./middleware/auth");

const app = express();
const PORT = 8001;

connectToMongoDB("mongodb://localhost:27017/short-url").then(() => console.log("MongoDB connected!"));

// Telling express that i use EJS view engine
app.set("view engine", "ejs");
// Tell Express that where the ejs file are store
app.set("views",path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended : false}));  // parse the form data
app.use(cookieParser()); // parse the cookie
app.use(checkForAuthentication);


app.use("/url", restrictTo(["NORMAL", "ADMIN"]), urlRoute);
// +++++++++++++++++
app.use("/", staticRoute);
app.use("/user", userRoute);

app.get("/url/:shortId", async(req,res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        {
            shortId
        },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                }
            }
        }
    );
    res.redirect(entry.redirectURL);
});


app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));