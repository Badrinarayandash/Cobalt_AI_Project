import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export const getChannels = async () => {
  const res = await axios.get(`${API}/api/slack/channels`);
  return res.data;
};

export const sendMessage = async (channel: string, text: string) => {
  return axios.post(`${API}/api/slack/send`, { channel, text });
};

export const scheduleMessage = async (channel: string, text: string, time: string) => {
  return axios.post(`${API}/api/slack/schedule`, { channel, text, scheduledTime: time });
};

export const getScheduledMessages = async () => {
  const res = await axios.get(`${API}/api/slack/scheduled`);
  return res.data;
};

export const cancelScheduledMessage = async (id: string) => {
  return axios.delete(`${API}/api/slack/scheduled/${id}`);
};
