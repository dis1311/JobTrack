import { storage } from '../data/storageAdapter.js';
import { hashPassword, verifyPassword, signAuthToken, sanitizeUser } from '../utils/authUtils.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const signup = async (req, res) => {
  try {
    const { name, email, password, role, targetRole, institution } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Full name is required' });
    }
    if (!email || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long' });
    }

    const existingUser = await storage.getUserByEmail(email);
    if (existingUser) {
      // If user previously signed in only with Google, let them set a password too
      if (!existingUser.passwordHash) {
        const updated = await storage.updateUser(existingUser._id, {
          name: name.trim(),
          passwordHash: hashPassword(password),
          role: role || existingUser.role || 'Student',
          targetRole: (targetRole || existingUser.targetRole || 'Software Engineer').trim(),
          institution: (institution || existingUser.institution || '').trim(),
        });
        const token = signAuthToken(updated);
        return res.status(200).json({
          success: true,
          token,
          user: sanitizeUser(updated),
          message: 'Password added to your account and signed in',
        });
      }
      return res.status(409).json({ success: false, message: 'An account with this email already exists. Please sign in instead.' });
    }

    const user = await storage.createUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash: hashPassword(password),
      authProvider: 'local',
      role: role || 'Student',
      targetRole: (targetRole || 'Software Engineer').trim(),
      institution: (institution || '').trim(),
    });

    const token = signAuthToken(user);
    res.status(201).json({
      success: true,
      token,
      user: sanitizeUser(user),
      message: 'Account created successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const user = await storage.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
    if (user.authProvider === 'google' && !user.passwordHash) {
      return res.status(401).json({
        success: false,
        message: 'This account uses Google Sign-In. Please click "Sign in with Google".',
      });
    }
    if (!verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = signAuthToken(user);
    res.json({
      success: true,
      token,
      user: sanitizeUser(user),
      message: 'Signed in successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const googleLogin = async (req, res) => {
  try {
    const { email, name, avatarUrl, credential } = req.body;
    let googleEmail = email;
    let googleName = name;
    let googleAvatar = avatarUrl || '';

    // Support decoding Google Identity Services JWT credential if provided
    if (credential && typeof credential === 'string' && credential.split('.').length === 3) {
      try {
        const payloadJson = Buffer.from(credential.split('.')[1], 'base64url').toString('utf8');
        const payload = JSON.parse(payloadJson);
        if (payload.email) googleEmail = payload.email;
        if (payload.name) googleName = payload.name;
        if (payload.picture) googleAvatar = payload.picture;
      } catch {
        return res.status(400).json({ success: false, message: 'Invalid Google credential' });
      }
    }

    if (!googleEmail || !EMAIL_REGEX.test(String(googleEmail).trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid Google email address' });
    }

    const cleanEmail = String(googleEmail).trim().toLowerCase();
    const fallbackName = cleanEmail.split('@')[0].replace(/[._-]+/g, ' ');
    const cleanName = (googleName && googleName.trim()) || fallbackName;

    const user = await storage.upsertGoogleUser({
      email: cleanEmail,
      name: cleanName,
      avatarUrl: googleAvatar,
    });

    const token = signAuthToken(user);
    res.json({
      success: true,
      token,
      user: sanitizeUser(user),
      message: 'Signed in with Google',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
};

export const updateProfile = async (req, res) => {
  try {
    const { name, role, targetRole, institution } = req.body;
    const updates = {};
    if (name && name.trim()) updates.name = name.trim();
    if (role) updates.role = role;
    if (targetRole !== undefined) updates.targetRole = targetRole.trim();
    if (institution !== undefined) updates.institution = institution.trim();

    const updated = await storage.updateUser(req.user._id, updates);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      user: sanitizeUser(updated),
      message: 'Profile updated successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
