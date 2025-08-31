import User from "../../models/UserSchema.js";

export default async function Logout(req, res) {
  const authId = req.user._id;

  try {
    if (!authId) {
      return res.status(401).json({ msg: "Unauthorized Access" });
    }

    const user = await User.findById(authId)
      

    if (!user) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    

    const options = {
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
      path: '/',
      domain: 'localhost'
    };


    res.clearCookie("RefreshToken", options);
    res.clearCookie("AccessToken", options);

    console.log('Cookies after clearing:', req.cookies);

    return res.status(200).json({ msg: "Logged out successfully" });
  } catch (err) {
    console.log("Error in logout", err);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
}
