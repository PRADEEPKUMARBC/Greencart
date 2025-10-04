import jwt from 'jsonwebtoken';

const authSeller = (req, res, next) => {
  const { sellerToken } = req.cookies;

  if (!sellerToken) {
    return res.json({ success: false, message: 'Not Authorized' });
  }

  try {
    const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);

    if (decoded.isSeller && decoded.email === process.env.SELLER_EMAIL) {
      req.sellerEmail = decoded.email; // optional, can use in controllers
      next();
    } else {
      return res.json({ success: false, message: 'Not Authorized' });
    }
  } catch (error) {
    console.log("JWT Error:", error.message);
    return res.json({ success: false, message: 'Not Authorized' });
  }
};

export default authSeller;
