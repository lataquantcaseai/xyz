// Deletes exactly the entries raj-seed.js created (health rows cascade).
const B = '/home/anirudh/quantcase/code/quantcase-backend';
require(`${B}/node_modules/dotenv`).config({path: `${B}/.env`});
const prisma = require(`${B}/config/prisma`);
const ids = require('./raj-seed-created.json').map((x) => x.id);
prisma.journalEntry.deleteMany({where: {id: {in: ids}}}).then((r) => { console.log('deleted', r.count); return prisma.$disconnect(); });
