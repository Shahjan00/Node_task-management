const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  dueDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending'
  },
  userId: {
    type: Number,
    required: true,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for efficient queries
taskSchema.index({ userId: 1 });
taskSchema.index({ userId: 1, status: 1 });
taskSchema.index({ dueDate: 1 });

// Methods
taskSchema.methods.toJSON = function() {
  const task = this.toObject();
  delete task.__v;
  return task;
};

// Static methods
taskSchema.statics.findByUserId = function(userId) {
  return this.find({ userId }).sort({ createdAt: -1 });
};

taskSchema.statics.findByUserIdAndId = function(userId, taskId) {
  return this.findOne({ userId: userId, _id: taskId });
};

taskSchema.statics.updateTask = function(userId, taskId, updateData) {
  return this.findOneAndUpdate(
    { userId: userId, _id: taskId },
    updateData,
    { new: true, runValidators: true }
  );
};

taskSchema.statics.deleteTask = function(userId, taskId) {
  return this.findOneAndDelete({ userId: userId, _id: taskId });
};

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
