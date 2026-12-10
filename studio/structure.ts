import type { StructureResolver } from "sanity/structure";
import { BarChartIcon } from "@sanity/icons/BarChart";
import { CogIcon } from "@sanity/icons/Cog";
import { DocumentsIcon } from "@sanity/icons/Documents";
import { HomeIcon } from "@sanity/icons/Home";
import { SINGLETON_DOCUMENTS } from "./lib/singletons";

type Singleton = (typeof SINGLETON_DOCUMENTS)[keyof typeof SINGLETON_DOCUMENTS];

export const structure: StructureResolver = (S) => {
  const singletonItem = (singleton: Singleton, icon: typeof HomeIcon) =>
    S.listItem()
      .id(singleton.id)
      .title(singleton.title)
      .icon(icon)
      .child(S.document().schemaType(singleton.type).documentId(singleton.id).title(singleton.title));

  return S.list()
    .title("Inhalte")
    .items([
      singletonItem(SINGLETON_DOCUMENTS.homePage, HomeIcon),
      S.divider(),
      S.documentTypeListItem("post").title("Artikel"),
      S.documentTypeListItem("category").title("Kategorien"),
      S.documentTypeListItem("faqItem").title("FAQ"),
      S.divider(),
      singletonItem(SINGLETON_DOCUMENTS.brokerComparisonPage, BarChartIcon),
      S.documentTypeListItem("broker").title("Broker"),
      S.divider(),
      S.listItem()
        .id("legal")
        .title("Rechtliches")
        .icon(DocumentsIcon)
        .child(
          S.list()
            .title("Rechtliches")
            .items([
              singletonItem(SINGLETON_DOCUMENTS.imprint, DocumentsIcon),
              singletonItem(SINGLETON_DOCUMENTS.privacyPolicy, DocumentsIcon),
            ]),
        ),
      singletonItem(SINGLETON_DOCUMENTS.siteSettings, CogIcon),
    ]);
};
