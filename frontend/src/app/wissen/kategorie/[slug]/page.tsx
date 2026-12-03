import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WissenIndex } from "@/components/wissen/WissenIndex";
import {
  categoryHref,
  getArticleSummaries,
  getCategories,
  getCategoryBySlug,
  getWissenPageContent,
} from "@/lib/wissen/data";

export const dynamicParams = false;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps<"/wissen/kategorie/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    return {};
  }
  return {
    title: `Ratgeber: ${category.title}`,
    description: category.description,
    alternates: { canonical: categoryHref(category.slug) },
  };
}

export default async function WissenCategoryPage({ params }: PageProps<"/wissen/kategorie/[slug]">) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const [content, categories, articles] = await Promise.all([
    getWissenPageContent(),
    getCategories(),
    getArticleSummaries(category.id),
  ]);

  return <WissenIndex content={content} categories={categories} articles={articles} activeCategory={category} />;
}
