const User = require("../models/user");
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/auth");

async function handleUserSignup(req, res) {
    const { name, email, password } = req.body;
    await User.create({
        name,
        email,
        password
    });
    return res.redirect("/");
}

async function handleUserLogin(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({email, password});
    if (!user) {
        return res.render("login", {
            error: "Invalid Credential"
        });
    }

    const token = setUser(user);

    
    // Cookie
    // const sessionId = uuidv4()
    // setUser(sessionId, user)
    // res.cookie("uid", sessionId);

    // res.cookie("uid", token);
    // // res.cookie("uid", token, {
    // //     domain: ".god.dev"  // www.god.dev // https.god.dev
    // // });

    // Token
    // return res.json({token});

    // return res.redirect("/");
    
    res.cookie("token", token);

    return res.redirect("/");
}

module.exports = {
    handleUserSignup,
    handleUserLogin
}