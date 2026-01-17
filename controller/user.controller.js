export const userRegistratrion = (req, res) => {
  try {
    const { name, email, mobileNumber, password, address, role } = req.body;

    // Basic validation
    if (!name || !email || !mobileNumber || !password || !address || !role) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Further processing like saving to database can be done here
    res
      .status(201)
      .json({ message: "User registered successfully.", data: req.body });
  } catch (error) {
    console.error("Error during user registration:", error.message);
    res.status(500).json({ message: "Internal server error." });
  }
};
