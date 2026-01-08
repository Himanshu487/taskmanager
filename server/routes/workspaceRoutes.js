const express = require("express");
const router = express.Router();
const workspaceController = require("../controllers/workspaceController");
const auth = require("../middleware/auth");

router.post("/create", auth, workspaceController.createWorkspace);
router.post("/invite", auth, workspaceController.inviteMember);
router.get("/members", auth, workspaceController.getWorkspaceMembers);

// Alias for team endpoint
router.get("/team", auth, workspaceController.getWorkspaceMembers);

module.exports = router;
