import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Resume title is required'],
      trim: true,
    },
    version: {
      type: String,
      required: true,
      default: 'v1.0',
    },
    fileName: {
      type: String,
      default: 'resume.pdf',
    },
    fileUrl: {
      type: String,
      default: '',
    },
    targetRole: {
      type: String,
      default: 'Full Stack Developer',
    },
    skills: [
      {
        type: String,
      },
    ],
    notes: {
      type: String,
      default: '',
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Resume = mongoose.models.Resume || mongoose.model('Resume', resumeSchema);
export default Resume;
