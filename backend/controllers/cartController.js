import User from "../models/User.js";

// Update User CartData : /api/cart/update
export const updateCart = async (req, res) => {
  try {
    const userIdentifier = req.user?.id || req.userId || req.user?.email;
    const { cartItems } = req.body;

    // ✅ Accept cartItems as an object, not array
    if (!cartItems || typeof cartItems !== "object") {
      return res.status(400).json({
        success: false,
        message: "cartItems is required and must be an object",
      });
    }

    if (!userIdentifier) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized: Missing user identifier",
      });
    }

    // ✅ check if it's a valid ObjectId
    const isValidObjectId =
      typeof userIdentifier === "string" &&
      /^[0-9a-fA-F]{24}$/.test(userIdentifier);

    const query = isValidObjectId
      ? { _id: userIdentifier }
      : { email: userIdentifier };

    // ✅ Save cartItems object to user document
    const user = await User.findOneAndUpdate(query, { cartItems }, { new: true });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "Cart updated successfully",
      cartItems: user.cartItems,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
