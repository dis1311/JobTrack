import { verifyAuthToken, sanitizeUser } from '../utils/authUtils.js';
import { storage } from '../data/storageAdapter.js';

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication required. Please sign in.' });
  }

  const token = authHeader.slice(7).trim();
  const decoded = verifyAuthToken(token);
  if (!decoded) {
    return res.status(401).json({ success: false, message: 'Session expired or invalid token. Please sign in again.' });
  }

  try {
    const user = await storage.getUserById(decoded.sub);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User account no longer exists.' });
    }
    req.user = sanitizeUser(user);
    next();
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
