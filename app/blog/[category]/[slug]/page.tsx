import { notFound } from "next/navigation";
import SiteHeader from "@/app/components/site/SiteHeader";
import Image from "next/image";
import Link from "next/link";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/app/lib/mdx";
import BlogContent from "@/app/components/blog/BlogContent";
import PostMetaSidebar from "@/app/components/blog/PostMetaSidebar";
import AuthorCard from "@/app/components/blog/AuthorCard";
import RelatedPosts from "@/app/components/blog/RelatedPosts";

interface PageProps {
    params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        category: post.category,
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: PageProps) {
    const { slug, category } = await params;
    const post = getPostBySlug(slug);
    if (!post) return { title: "Post Not Found" };

    const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://devtarun.com";
    const postUrl = `${siteUrl}/blog/${category}/${slug}`;
    const imageUrl = post.imageURL ? `${siteUrl}${post.imageURL}` : `${siteUrl}/opengraph-image`;

    return {
        title: `${post.title} | DevTarun Blog`,
        description: post.description,
        openGraph: {
            title: post.title,
            description: post.description,
            type: "article",
            url: postUrl,
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                },
            ],
            publishedTime: post.date,
            authors: ["Tarun Singh"],
            section: post.category,
            tags: post.tags,
            siteName: "DevTarun Blog",
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.description,
            images: [imageUrl],
            creator: "@devtarun",
            site: "@devtarun",
        },
        alternates: {
            canonical: postUrl,
        },
    };
}

export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) notFound();

    const relatedPosts = getRelatedPosts(post.slug, post.category, 3);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: post.imageURL ? `https://devtarun.com${post.imageURL}` : "https://devtarun.com/opengraph-image",
        datePublished: post.date,
        author: {
            "@type": "Person",
            "name": "Tarun Singh",
            "url": "https://devtarun.com",
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://blog.devtarun.com/${post.category}/${post.slug}`
        }
    };

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Portfolio",
                "item": "https://devtarun.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Blog",
                "item": "https://blog.devtarun.com"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": post.category.replace(/-/g, " "),
                "item": `https://blog.devtarun.com/${post.category}`
            },
            {
                "@type": "ListItem",
                "position": 4,
                "name": post.title,
                "item": `https://blog.devtarun.com/${post.category}/${post.slug}`
            }
        ]
    };

    return (
        <div className="min-h-screen bg-paper">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            {/* Top nav */}
            <SiteHeader external active="blog" />

            {/* Breadcrumb */}
            <div className="border-b border-line/60">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm">
                    <Link href="/" className="text-accent hover:text-accent-deep transition-colors font-medium">
                        Blog
                    </Link>
                    <span style={{ color: "#3a3a35" }}>/</span>
                    <Link href={`/${post.category}`} className="text-accent hover:text-accent-deep transition-colors capitalize">
                        {post.category.replace(/-/g, " ")}
                    </Link>
                    <span style={{ color: "#3a3a35" }}>/</span>
                    <span className="text-muted truncate">{post.title}</span>
                </div>
            </div>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 overflow-x-hidden">
                {/* Hero section: Image centered, then title+desc with meta sidebar */}
                <div className="max-w-5xl mx-auto">
                    {/* Centered Image — respects natural size */}
                    {post.imageURL && (
                        <div className="mb-8">
                            <div className="relative w-fit max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border border-line">
                                <Image
                                    src={post.imageURL}
                                    alt={post.title}
                                    width={320}
                                    height={320}
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    )}

                    {/* Title + Description  |  Meta Sidebar */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-8 lg:gap-14 mb-16">
                        {/* Left: Title + Description */}
                        <header>
                            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ink leading-[1.15] mb-5">
                                {post.title}
                            </h1>
                            <p className="text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: "#3a3a35" }}>
                                {post.description}
                            </p>
                        </header>

                        {/* Right: Meta Sidebar (aligned to top of title) */}
                        <div className="lg:pt-1">
                            <PostMetaSidebar post={post} />
                        </div>
                    </div>
                </div>

                {/* Full-width Divider */}
                <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen border-t border-line mb-14" />

                {/* Content — centered, readable width */}
                <div className="max-w-3xl mx-auto">
                    <BlogContent source={post.content} />
                </div>

                {/* Full-width Divider */}
                <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen border-t border-line my-14" />

                {/* Author */}
                <div className="max-w-3xl mx-auto">
                    <AuthorCard />
                </div>

                {/* Related Posts */}
                <RelatedPosts posts={relatedPosts} />
            </main>
        </div>
    );
}
