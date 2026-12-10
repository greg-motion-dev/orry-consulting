import { defineConfig, isDev } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { deDELocale } from "@sanity/locale-de-de";
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from "./lib/env";
import { SINGLETON_IDS, SINGLETON_TYPES } from "./lib/singletons";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const SINGLETON_ACTIONS: ReadonlySet<string> = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "Orryana",
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  plugins: [
    structureTool({ structure }),
    deDELocale(),
    ...(isDev ? [visionTool({ defaultApiVersion: SANITY_API_VERSION })] : []),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter((template) => !SINGLETON_TYPES.has(template.schemaType)),
  },
  document: {
    actions: (actions, context) =>
      SINGLETON_IDS.has(context.documentId ?? "")
        ? actions.filter((action) => action.action !== undefined && SINGLETON_ACTIONS.has(action.action))
        : actions,
    newDocumentOptions: (options) => options.filter((option) => !SINGLETON_TYPES.has(option.templateId)),
  },
});
