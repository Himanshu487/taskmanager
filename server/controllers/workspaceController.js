const Workspace = require("../models/Workspace");
const User = require("../models/User");
const crypto = require("crypto");

// Create a new workspace
exports.createWorkspace = async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user.id;

    // Generate a unique invite code
    const inviteCode = crypto.randomBytes(16).toString("hex");

    const workspace = new Workspace({
      name,
      members: [userId],
      inviteCode,
    });

    await workspace.save();

    // Update user's workspace
    await User.findByIdAndUpdate(userId, { workspace: workspace._id });

    res.status(201).json(workspace);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Invite a member to the workspace
exports.inviteMember = async (req, res) => {
  try {
    const { email } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user.workspace) {
      return res.status(400).json({ message: "User is not part of a workspace" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      // Add to workspace members
      await Workspace.findByIdAndUpdate(user.workspace, {
        $addToSet: { members: existingUser._id },
      });
      await User.findByIdAndUpdate(existingUser._id, { workspace: user.workspace });
      res.json({ message: "User added to workspace" });
    } else {
      // Send invite email (placeholder for SendGrid/Resend integration)
      const workspace = await Workspace.findById(user.workspace);
      const inviteLink = `https://taskmanager-dhzz.onrender.com/signup?inviteCode=${workspace.inviteCode}`;
      // TODO: Integrate with SendGrid/Resend to send email
      console.log(`Invite link: ${inviteLink}`);
      res.json({ message: "Invite sent" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get workspace members
exports.getWorkspaceMembers = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).populate("workspace");
    console.log("User workspace:", user.workspace); // Debug log
    if (!user.workspace) {
      return res.status(400).json({ message: "User is not part of a workspace" });
    }

    const workspace = await Workspace.findById(user.workspace._id).populate("members", "name email");
    res.json(workspace.members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
