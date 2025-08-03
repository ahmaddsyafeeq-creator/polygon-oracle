require("dotenv").config();
const { ethers } = require("ethers");
const axios = require("axios");
const cron = require("node-cron");

// Polygon provider
const provider = new ethers.JsonRpcProvider(process.env.ALCHEMY_POLYGON_MAINNET_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Contract details
const contractAddress = "0x47f547aAfdd5DA2446EA6802bdCEC75839662f7E";
const abi = [
  "function updateEngagement(string platform, uint likes, uint shares, uint comments) public",
];

// Create contract instance
const oracle = new ethers.Contract(contractAddress, abi, wallet);

// Mock API endpoint (example JSON)
const MOCK_API = "https://mocki.io/v1/6cbb0c68-6b2a-4f49-9a69-97b62470c22e"; // Replace with your own link

async function updateEngagementData() {
  try {
    console.log("Fetching engagement data...");
    const response = await axios.get(MOCK_API);
    const data = response.data;

    // Loop through platforms
    for (let platform of Object.keys(data)) {
      const { likes, shares, comments } = data[platform];
      console.log(`Updating ${platform} -> Likes: ${likes}, Shares: ${shares}, Comments: ${comments}`);

      const tx = await oracle.updateEngagement(platform, likes, shares, comments);
      await tx.wait();
      console.log(`✅ Updated ${platform} on-chain: ${tx.hash}`);
    }
  } catch (error) {
    console.error("Error updating engagement:", error.message);
  }
}

// Schedule: every 5 minutes
cron.schedule("*/5 * * * *", () => {
  console.log("⏳ Running scheduled update...");
  updateEngagementData();
});

console.log("✅ Oracle update service is running...");
