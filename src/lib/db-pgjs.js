// src/lib/db-pgjs.js
// 单例 postgres.js 客户端 - 适合 Netlify Functions（serverless）
// 注意：若你未安装 @netlify/database，请删除或注释掉 getConnectionString 的相关行，改为只使用 process.env.NETLIFY_DB_URL

import postgres from 'postgres';
// 可选：若在 Netlify 平台并已安装 @netlify/database，可以启用下面一行以使用 Netlify 提供的连接字符串.
// import { getConnectionString } from '@netlify/database';

const connectionString =
  process.env.NETLIFY_DB_URL
  // Uncomment the next line if you installed @netlify/database and want to use it:
  // || (typeof getConnectionString === 'function' ? getConnectionString() : undefined)
  || process.env.DATABASE_URL;

if (!globalThis.__PGS__) {
  globalThis.__PGS__ = postgres(connectionString, {
    ssl: { rejectUnauthorized: false }, // 如果需要 SSL，请保留；本地测试可修改
    max: parseInt(process.env.PG_MAX_CLIENTS || '4', 10),
  });
}

export const sql = globalThis.__PGS__;// src/functions/get-users-pgjs.js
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
}// scripts/test-db.mjs
// 本地测试脚本：在项目根运行（需设置 NETLIFY_DB_URL 环境变量）
import { sql } from '../src/lib/db-pgjs.js';

(async () => {
  try {
    const res = await sql`SELECT now() as now`;
    console.log('DB test result:', res);
    process.exit(0);
  } catch (err) {
    console.error('DB test error:', err);
    process.exit(1);
  }
})();
