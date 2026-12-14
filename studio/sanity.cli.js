import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.qfftxh6q,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
});
