import { defineCliConfig } from "sanity/cli";
import { SANITY_DATASET, SANITY_PROJECT_ID } from "./lib/env";

export default defineCliConfig({
  api: {
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
  },
  studioHost: "orryana",
  deployment: {
    appId: "um34xawu4svlk7y1ffp0s0x1",
    autoUpdates: true,
  },
  typegen: {
    path: "../frontend/src/sanity/**/*.ts",
    schema: "./schema.json",
    generates: "../frontend/src/sanity/types.ts",
    overloadClientMethods: false,
  },
});
