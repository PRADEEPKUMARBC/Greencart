import jwt from 'jsonwebtoken';

// Login Seller : /api/seller/login
export const sellerLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email === process.env.SELLER_EMAIL && password === process.env.SELLER_PASSWORD) {
      // Create JWT with seller info
      const token = jwt.sign(
  { id: "seller123", email, isSeller: true },   // include id
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);


      // Set cookie
      res.cookie("sellerToken", token, {
        httpOnly: true,
        secure: false,   // false for local dev
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      // ✅ Return token in JSON response too
      return res.json({ 
        success: true, 
        message: "Logged in successfully", 
        token 
      });
    } else {
      return res.json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};



// Seller Auth Check : /api/seller/is-auth
export const isSellerAuth = async (req, res) => {
  try {
    return res.json({ success: true, message: "Seller is authenticated" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// Logout Seller : /api/seller/logout
export const sellerLogout = async (req, res) => {
  res.clearCookie("sellerToken", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  return res.json({ success: true, message: "Logged out successfully" });
};
