import { Router } from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
import Token from '../models/Token';

dotenv.config();
const router = Router();

router.get('/oauth', (req, res) => {
  const url = `https://slack.com/oauth/v2/authorize?client_id=${process.env.SLACK_CLIENT_ID}&scope=chat:write,channels:read&redirect_uri=${process.env.SLACK_REDIRECT_URI}`;
  res.redirect(url);
});

router.get('/oauth/callback', async (req, res) => {
  const code = req.query.code as string;
  try {
    const response = await axios.post('https://slack.com/api/oauth.v2.access', null, {
      params: {
        code,
        client_id: process.env.SLACK_CLIENT_ID,
        client_secret: process.env.SLACK_CLIENT_SECRET,
        redirect_uri: process.env.SLACK_REDIRECT_URI
      }
    });

    const { access_token, refresh_token, expires_in, team } = response.data;

    const existing = await Token.findOne({ teamId: team.id });
    if (existing) {
      existing.accessToken = access_token;
      existing.refreshToken = refresh_token;
      existing.expiresAt = new Date(Date.now() + expires_in * 1000);
      await existing.save();
    } else {
      await Token.create({
        teamId: team.id,
        accessToken: access_token,
        refreshToken: refresh_token,
        expiresAt: new Date(Date.now() + expires_in * 1000)
      });
    }

    res.send('Slack connected!');
  } catch (err) {
    console.error(err);
    res.status(500).send('OAuth failed');
  }
});

export default router;
