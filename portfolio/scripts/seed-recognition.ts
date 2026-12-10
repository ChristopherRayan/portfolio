/**
 * Seeds the Recognition entries and the Msambizi project into MongoDB.
 * Safe to re-run: records are upserted by slug.
 *
 *   npm run seed:recognition            # uses MONGODB_URI from .env.local / environment
 */
import dns from 'node:dns';
import { config } from 'dotenv';
import mongoose from 'mongoose';
import Achievement from '../src/models/Achievement';
import Project from '../src/models/Project';
import { msambiziProject, recognition } from '../src/content/recognition';

config({ path: '.env.local' });
config();
dns.setServers(['1.1.1.1', '8.8.8.8']);

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set. Add it to .env.local or pass it in the environment.');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 30000 });

  for (const { _id, date, ...item } of recognition) {
    void _id;
    await Achievement.updateOne({ slug: item.slug }, { $set: { ...item, date: new Date(date) } }, { upsert: true, runValidators: true });
    console.log(`recognition: ${item.slug}`);
  }

  const { _id, ...project } = msambiziProject;
  void _id;
  await Project.updateOne({ slug: project.slug }, { $set: project }, { upsert: true });
  console.log(`project: ${project.slug}`);

  await mongoose.disconnect();
}

main().catch(async error => {
  console.error(error instanceof Error ? error.message : error);
  await mongoose.disconnect();
  process.exit(1);
});
