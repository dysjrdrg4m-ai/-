// src/functions/get-users-pgjs.js
// Netlify Function 示例：使用 postgres.js 单例查询
import { sql } from '../lib/db-pgjs.js';

export async function handler(event, context) {
  try {
    // 用你的表名/字段替换下面这行
    const users = await sql`SELECT id, email FROM users LIMIT 50`;
    return {
      statusCode: 200,
      body: JSON.stringify(users),
    };
  } catch (err) {
    console.error('DB query error', err);
    return { statusCode: 500, body: 'Internal Server Error' };
  }
} Commit 
