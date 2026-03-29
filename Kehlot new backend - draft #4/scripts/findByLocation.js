import { prisma } from '../src/config/db.js';

async function run() {
  try {
    const loc = process.argv[2] || 'bole';
    const rows = await prisma.serviceProvider.findMany({
      where: { location: { contains: loc, mode: 'insensitive' } },
      select: { id: true, userId: true, location: true, serviceType: true },
    });

    console.log(rows);
  } catch (err) {
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
}

run();