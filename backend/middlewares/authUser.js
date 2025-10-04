// import jwt from 'jsonwebtoken'

// const authUser = async (req,res, next) => {
//     const {token} = req.cookies;

//     if(!token) {
//         return res.json({ success: false, message: 'Not Authorized'})
//     }


//     try {
//         const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)
//         if(tokenDecode._id) {
//             req.body.userId = tokenDecode._id;
//         } else {
//             return res.json({ success : false, message: 'Not Authorized'})
//         }
//         next();
//     } catch (error) {
//         res.json({ success: false, message: 'Not Authorized'})
//     }
// }

// export default authUser

// import jwt from "jsonwebtoken";

// const authUser = (req, res, next) => {
//   let token;

//   // Check Authorization header
//   if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
//     token = req.headers.authorization.split(" ")[1];
//   } 
//   // Fallback to cookie
//   else if (req.cookies.token) {
//     token = req.cookies.token;
//   }

//   if (!token) {
//     return res.status(401).json({ success: false, message: "Not Authorized" });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.userId = decoded.id || decoded.email; // depending on what you included in JWT
//     next();
//   } catch (error) {
//     console.log("JWT Error:", error.message);
//     return res.status(401).json({ success: false, message: "Not Authorized" });
//   }
// };

// export default authUser;

import jwt from "jsonwebtoken";

const authUser = (req, res, next) => {
  try {
    let token =
      req.cookies.token ||
      req.cookies.sellerToken ||
      req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ success: false, message: "Not Authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // ✅ attach full payload (id or seller flag)
    next();
  } catch (error) {
    console.error("JWT Error:", error.message);
    res.status(401).json({ success: false, message: "Not Authorized" });
  }
};

export default authUser;
