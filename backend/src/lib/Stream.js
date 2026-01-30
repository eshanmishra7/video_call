import { StreamChat } from 'stream-chat';
import { ENV } from './env.js';

const apiKey = ENV.STREAM_API_KEY;
const apiSecret = ENV.STREAM_PRIVATE_KEY;

if (!apiKey || !apiSecret) {
  console.error("Stream API key or secret is not defined in environment variables");
}

export const chatClient = new StreamChat(apiKey, apiSecret);

// 👇 alias
export const streamClient = chatClient;

export const upsertStreamUser = async (userData) => {
  try {
    await chatClient.upsertUser(userData);
    console.log("Stream user upserted:", userData);
  } catch (error) {
    console.error("Error upserting stream user:", error);
  }
};

export const deleteStreamUser = async (userId) => {
  try {
    await chatClient.deleteUser(userId);
    console.log("Stream user deleted:", userId);
  } catch (error) {
    console.error("Error deleting stream user:", error);
  }
};
