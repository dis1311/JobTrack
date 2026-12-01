import mongoose from 'mongoose';

let isMongoConnected = false;
let mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jobtrack';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2500, // Quick timeout if no local mongo running
    });
    isMongoConnected = true;
    console.log(`[JobTrack DB] MongoDB connected successfully: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isMongoConnected = false;
    console.log(`[JobTrack DB] Notice: MongoDB local service not active (${error.message}).`);
    console.log(`[JobTrack DB] Activated Persistent JSON Storage Engine. All features work seamlessly!`);
    return false;
  }
};

export const getDbStatus = () => ({
  mode: isMongoConnected ? 'mongodb' : 'json-file',
  connected: isMongoConnected,
  database: isMongoConnected ? 'MongoDB' : 'Persistent JSON Store (MongoDB-Ready)',
  uri: isMongoConnected ? mongoUri : 'local-data-store',
});

export const getIsMongoConnected = () => isMongoConnected;
