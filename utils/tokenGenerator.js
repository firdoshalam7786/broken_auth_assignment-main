const crypto = require("crypto");
const { getSecretFromDB } = require("./mockDb");

const generateToken = async (email) => {
  try {
    const secret = await getSecretFromDB();

    return crypto
      .createHmac("sha256", secret)
      .update(email)
      .digest("base64");
  } catch (error) {
    // THE BUG: Empty catch block.
    console.log("Token generator failed", error)
    // Error is swallowed and undefined is returned.
     throw new Error("failed to generate token")
  }
};

module.exports = { generateToken };
