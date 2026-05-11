const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    role: { type: String, enum: ['admin', 'member'], default: 'member' }
  }],
  status: { type: String, enum: ['active', 'completed', 'archived'], default: 'active' },
  dueDate: { type: Date },
  color: { type: String, default: '#6366f1' },
  createdAt: { type: Date, default: Date.now }
});

// Owner is always included as admin in members
ProjectSchema.pre('save', function (next) {
  const ownerExists = this.members.some(m => m.user.toString() === this.owner.toString());
  if (!ownerExists) {
    this.members.unshift({ user: this.owner, role: 'admin' });
  }
  next();
});

module.exports = mongoose.model('Project', ProjectSchema);
