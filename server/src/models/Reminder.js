import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Reminder title is required'],
      trim: true,
    },
    company: {
      type: String,
      default: '',
    },
    jobId: {
      type: mongoose.Schema.Types.Mixed,
      ref: 'Job',
    },
    type: {
      type: String,
      enum: ['Interview', 'Follow-up', 'Application Deadline', 'Offer Decision', 'Custom'],
      default: 'Follow-up',
    },
    dueDate: {
      type: Date,
      required: [true, 'Due date is required'],
    },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium',
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String,
      default: '',
    },
    emailTemplate: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const Reminder = mongoose.models.Reminder || mongoose.model('Reminder', reminderSchema);
export default Reminder;
