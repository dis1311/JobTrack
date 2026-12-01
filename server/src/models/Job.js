import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    companyWebsite: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: 'Remote',
    },
    type: {
      type: String,
      enum: ['Full-time', 'Internship', 'Contract', 'Part-time', 'Freelance'],
      default: 'Full-time',
    },
    platform: {
      type: String,
      enum: ['LinkedIn', 'Naukri', 'Indeed', 'Company Website', 'Referral', 'Wellfound', 'Other'],
      default: 'LinkedIn',
    },
    status: {
      type: String,
      enum: ['Wishlist', 'Applied', 'In Review', 'Interview', 'Offer', 'Rejected', 'Withdrawn'],
      default: 'Applied',
    },
    salary: {
      type: String,
      default: '',
      trim: true,
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    deadline: {
      type: Date,
    },
    jobUrl: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
    resumeVersion: {
      type: String,
      default: 'Default Resume',
      trim: true,
    },
    coverLetter: {
      type: String,
      default: '',
    },
    portfolioUrl: {
      type: String,
      trim: true,
      default: '',
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    contactPerson: {
      name: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      role: { type: String, default: '' },
    },
    notes: {
      type: String,
      default: '',
    },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium',
    },
    followUpDate: {
      type: Date,
    },
    followUpStatus: {
      type: String,
      enum: ['Pending', 'Sent', 'None'],
      default: 'None',
    },
    history: [
      {
        status: String,
        date: { type: Date, default: Date.now },
        note: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Job = mongoose.models.Job || mongoose.model('Job', jobSchema);
export default Job;
