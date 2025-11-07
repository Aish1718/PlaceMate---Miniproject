import LoginLog from "../models/LoginLog.js";

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await bcrypt.compare(password, user.password))) {
    // Create login log
    await LoginLog.create({
      user: user._id,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
      status: "success",
    });

    res.json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    // Log failed attempt
    await LoginLog.create({
      user: user?._id,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
      status: "failed",
    });

    res.status(401);
    throw new Error("Invalid email or password");
  }
});
