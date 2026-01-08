const mongoose = require('mongoose');
const User = require('./models/User');
const Workspace = require('./models/Workspace');
const crypto = require('crypto');

async function migrateUsers() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager');

    // Find users without workspaces
    const usersWithoutWorkspace = await User.find({ workspace: { $exists: false } });
    console.log(`Found ${usersWithoutWorkspace.length} users without workspaces`);

    // Create workspaces for each user
    for (const user of usersWithoutWorkspace) {
      const inviteCode = crypto.randomBytes(16).toString('hex');
      const workspace = new Workspace({
        name: `${user.name}'s Workspace`,
        members: [user._id],
        inviteCode,
      });

      await workspace.save();
      user.workspace = workspace._id;
      await user.save();
      console.log(`Created workspace for: ${user.email}`);
    }

    console.log('Migration completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  }
}

migrateUsers();
