#!/usr/bin/env bun
/**
 * Keep-Alive Script for Render Worker
 * Run this as a separate Cron Job on Render to ping your worker every 10 minutes
 * This prevents the worker from spinning down on Render's free tier
 */

const WORKER_URL = process.env.WORKER_URL || 'https://api.vedaai.skartik.xyz';

async function pingWorker() {
  try {
    const response = await fetch(`${WORKER_URL}/health`);
    if (response.ok) {
      const data = await response.json();
      console.log(`✅ Worker is alive - MongoDB: ${data.mongoConfigured}, Redis: ${data.redisConfigured}`);
      return true;
    }
    console.error('❌ Worker health check failed');
    return false;
  } catch (error) {
    console.error('❌ Failed to reach worker:', error);
    return false;
  }
}

// Run immediately
console.log(`🔄 Pinging worker at ${WORKER_URL}...`);
pingWorker().then(success => {
  process.exit(success ? 0 : 1);
});
