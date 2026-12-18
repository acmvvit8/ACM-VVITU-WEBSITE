import { existsSync, readFileSync } from 'node:fs';
import { createClient } from '@sanity/client';

if (existsSync('.env')) {
  readFileSync('.env', 'utf8').split('\n').forEach((line) => {
    const match = line.match(/^([A-Z_]+)=(.*)$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].trim();
    }
  });
}

const {
  SANITY_STUDIO_PROJECT_ID: projectId,
  SANITY_STUDIO_DATASET: dataset = 'production',
  SANITY_AUTH_TOKEN: token,
} = process.env;

if (!projectId || !token) {
  throw new Error(
    'Set SANITY_STUDIO_PROJECT_ID and a newly rotated SANITY_AUTH_TOKEN in studio/.env.'
  );
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2025-01-01',
  useCdn: false,
});

const documents = await client.fetch('*[_type == "communityMember"]{_id}');
console.info(`Found ${documents.length} community member documents.`);

if (!process.argv.includes('--apply')) {
  console.info(
    'Dry run only. Back up any records you need, then rerun with -- --apply to remove their identifying fields.'
  );
  process.exit(0);
}

const identifyingFields = [
  'name',
  'rollNo',
  'branch',
  'phone',
  'membershipId',
];

for (let offset = 0; offset < documents.length; offset += 100) {
  const transaction = client.transaction();
  documents
    .slice(offset, offset + 100)
    .forEach(({ _id }) =>
      transaction.patch(_id, (patch) => patch.unset(identifyingFields))
    );
  await transaction.commit();
}

console.info(`Removed identifying fields from ${documents.length} documents.`);
