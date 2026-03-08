const appendContact = require("../services/googleSheetService");

exports.submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    /* -------- Validation -------- */

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required",
      });
    }

    /* -------- Save to Sheet -------- */

    await appendContact({
      name,
      email,
      subject: subject || "",
      message,
    });

    /* -------- Response -------- */

    res.status(200).json({
      success: true,
      message: "Message submitted successfully",
    });

  } catch (error) {

    console.error("Contact Form Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });

  }
};