import Address from "../models/address.js";

// Add Address
export const addAddress = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ from middleware
    const address = req.body;   // body contains the full address fields

    // Validation
    const requiredFields = ["firstName","lastName","email","street","city","state","zipcode","country","phone"];
    for (let field of requiredFields) {
      if (!address[field]) {
        return res.status(400).json({ success: false, message: `${field} is required` });
      }
    }

    const newAddress = await Address.create({ ...address, userId });
    res.json({ success: true, message: "Address added successfully", address: newAddress });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Address
export const getAddress = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ from middleware
    const addresses = await Address.find({ userId });
    res.json({ success: true, addresses });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
