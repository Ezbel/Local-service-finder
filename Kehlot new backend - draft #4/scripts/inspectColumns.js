import { prisma } from '../src/config/db.js';

async function run() {
  try {
    for (const table of ['ServiceProvider', 'Rating', 'User']) {
      const rows = await prisma.$queryRaw`SELECT column_name::text as column_name FROM information_schema.columns WHERE table_name=${table}`;
      console.log(table, rows.map(r => r.column_name));
    }
  } catch (err) {
    console.error('error:', err);
  } finally {
    await prisma.$disconnect();
  }
}

run();