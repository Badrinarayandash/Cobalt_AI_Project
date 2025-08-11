import mongoose from 'mongoose';

const tokenSchema = new mongoose.Schema({
  teamId: { type: String, required: true },
  accessToken: { type: String, required: true },
  refreshToken: { type: String, required: true },
  expiresAt: { type: Date, required: true }
});

export default mongoose.model('Token', tokenSchema);
