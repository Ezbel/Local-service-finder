import { prisma } from '../src/config/db.js';

async function run() {
  try {
    const p = await prisma.serviceProvider.findUnique({ where: { id: Number(process.argv[2] || 5) } });
    console.log('provider:', p);
  } catch (err) {
    console.error('error:', err);
  } finally {
    await prisma.$disconnect();
  }
}

run();