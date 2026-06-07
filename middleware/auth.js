const { getUser } = require("../service/auth");

// async function restrictToLoggedInUserOnly(req, res, next) {
//     const userUid = req.cookies?.uid;
//     if(!userUid) return res.redirect("/login");
//     const user = getUser(userUid);
//     if(!user) return res.redirect("/login");
//     req.user = user;
//     next();
// }

// async function checkAuth(req, res, next) {
//     const userUid = req.cookies?.uid;
    
//     const user = getUser(userUid);
    
//     req.user = user;
//     next()
// }

// vdo-22
// async function restrictToLoggedInUserOnly(req, res, next) {
//     const userUid = req.headers["Authorization"];
//     if(!userUid) return res.redirect("/login");
//     const token = userUid.split("Bearer ")[1];  // "Bearer [35173fhsvjs7627]"
//     const user = getUser(token);
//     if(!user) return res.redirect("/login");
//     req.user = user;
//     next();
// }


// async function checkAuth(req, res, next) {
//     const userUid = req.headers["authorization"];
//     const token = userUid.split("Bearer ")[1];  
//     const user = getUser(token);
    
//     req.user = user;
//     next()
// }

// module.exports = {
//     restrictToLoggedInUserOnly,
//     checkAuth
// }

// vdo-23

function checkForAuthentication(req, res, next) {
    const tokenCookie = req.cookies?.token;
    req.user = null;
    if( !tokenCookie ) return next();

    const token = tokenCookie
    const user = getUser(token);
    
    req.user = user;
    return next();
}

function restrictTo(roles = []) {
    return function (req, res, next) {
        if(!req.user) return res.redirect("/login");
        if(!roles.includes(req.user.role)) return res.end("UnAuthorized");
        return next();
    }
}



module.exports = {
    checkForAuthentication,
    restrictTo
}