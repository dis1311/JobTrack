import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    jobId: {
      type: mongoose.Schema.Types.Mixed,
      ref: 'Job',
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
    },
    round: {
      type: String,
      required: true,
      default: 'Technical Round 1',
    },
    date: {
      type: Date,
      required: [true, 'Interview date is required'],
    },
    time: {
      type: String,
      default: '11:00 AM',
    },
    type: {
      type: String,
      enum: ['Google Meet', 'Zoom', 'MS Teams', 'In-Person', 'Phone Call', 'HackerRank / Coding Test'],
      default: 'Google Meet',
    },
    meetingLink: {
      type: String,
      default: '',
      trim: true,
    },
    interviewer: {
      name: { type: String, default: '' },
      role: { type: String, default: '' },
      email: { type: String, default: '' },
    },
    status: {
      type: String,
      enum: ['Scheduled', 'Completed', 'Rescheduled', 'Cancelled'],
      default: 'Scheduled',
    },
    prepNotes: {
      type: String,
      default: '',
    },
    feedback: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const Interview = mongoose.models.Interview || mongoose.model('Interview', interviewSchema);
export default Interview;
