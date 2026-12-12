import type { Metadata } from "next";
import SiteHeader from "@/app/components/site/SiteHeader";
import Link from "next/link";
import { getCategories, getPostsByCategory } from "@/app/lib/mdx";
import CategoryLanding from "@/app/components/blog/CategoryLanding";

interface PageProps {
    params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
    const categories = getCategories();
    return categories.map((cat) => ({ category: cat }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { category } = await params;
    const label = category.replace(/-/g, " ");
    return {
        title: `${label.charAt(0).toUpperCase() + label.slice(1)} | Blog | Tarun Singh`,
        description: `Articles about ${label} by Tarun Singh.`,
    };
}

export default async function CategoryPage({ params }: PageProps) {
    const { category } = await params;
    const posts = getPostsByCategory(category);
    const allCategories = getCategories();
    const label = category.replace(/-/g, " ");

    return (
        <div className="min-h-screen bg-paper">
            {/* Nav */}
            <SiteHeader external active="blog" />

            {/* Breadcrumb */}
            <div className="border-b border-line/60">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm">
                    <Link href="/" className="text-accent hover:text-accent-deep transition-colors font-medium">
                        Blog
                    </Link>
                    <span style={{ color: "#3a3a35" }}>/</span>
                    <span className="text-ink capitalize font-medium">{label}</span>
                </div>
            </div>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 max-w-6xl">
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-4xl sm:text-5xl font-bold text-ink mb-2 capitalize">{label}</h1>
                    <p className="text-base" style={{ color: "#3a3a35" }}>
                        {posts.length} {posts.length === 1 ? "article" : "articles"}
                    </p>
                </div>

                <CategoryLanding
                    posts={posts}
                    categories={allCategories}
                    currentCategory={category}
                />
            </main>
        </div>
    );
}
