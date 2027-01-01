import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { appelContact, ariane, categorieActu, dateFr, esc } from "@/lib/site/ressources-html";

/* Article d'actualité du nouveau design : contenu, titre et description Google lus dans l'admin (table news_posts), comme avant. */
type PageProps = {
    params: Promise<{
        slug: string;
    }>;
};

type NewsPost = {
    id: string;
    slug: string;
    title: string;
    excerpt: string | null;
    content: string;
    category: string;
    image_url: string | null;
    video_url: string | null;
    price_label: string | null;
    market_price_label: string | null;
    cta_label: string | null;
    cta_href: string | null;
    cta_type: string | null;
    seo_title: string | null;
    seo_description: string | null;
    tags: string[];
    source_urls: string[];
    published_at: string | null;
};



async function getPost(slug: string) {
    const supabase = createServerSupabaseClient();

    const { data, error } = await supabase
        .from("news_posts")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();

    if (error) {
        console.error("Erreur récupération publication :", error);
    }

    return (data ?? null) as NewsPost | null;
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) {
        return {
            title: "Publication introuvable",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const title = post.seo_title || post.title;
    const description =
        post.seo_description ||
        post.excerpt ||
        "Découvrez cette publication PaxSolutio.";

    return {
        title,
        description,

        alternates: {
            canonical: `/nouveautes/${post.slug}`,
        },

        openGraph: {
            title,
            description,
            url: `/nouveautes/${post.slug}`,
            type: "article",
            images: post.image_url
                ? [
                    {
                        url: post.image_url,
                        alt: post.title,
                    },
                ]
                : undefined,
            publishedTime: post.published_at || undefined,
        },

        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: post.image_url ? [post.image_url] : undefined,
        },
    };
}

export default async function NewsPostPage({ params }: PageProps) {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) {
        notFound();
    }
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.seo_description || post.excerpt || undefined,
        datePublished: post.published_at || undefined,
        image: post.image_url || undefined,
        author: { "@type": "Organization", name: "PaxSolutio" },
        publisher: { "@type": "Organization", name: "PaxSolutio", url: "https://paxsolutio.com" },
        mainEntityOfPage: { "@type": "WebPage", "@id": `https://paxsolutio.com/nouveautes/${post.slug}` },
    };
    const haut =
        ariane(["Actualités", "/nouveautes"], post.title) +
        `<div class="w n hd" style="padding-bottom:0"><p class="k">${esc(categorieActu(post.category))}${post.published_at ? " · " + esc(dateFr(post.published_at)) : ""}</p>` +
        `<h1 class="T" style="font-size:clamp(34px,4.4vw,56px);margin-top:10px">${esc(post.title)}</h1>` +
        (post.excerpt ? `<div class="prose"><p style="font-size:19px;color:var(--mut)">${esc(post.excerpt)}</p></div>` : "") +
        (post.image_url ? `<img src="${esc(post.image_url)}" alt="${esc(post.title)}" style="width:100%;border-radius:16px;margin-top:22px">` : "") +
        "</div>";
    const externe = (href?: string) => !!href && /^https?:/.test(href) && !/^https?:\/\/(www\.)?paxsolutio\.com/.test(href);
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
            <SitePage slug="ressources" before={haut} after="">
                <article className="w n">
                    <div className="prose">
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                                a: ({ href, children }) => (
                                    <a href={href} {...(externe(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>
                                ),
                                img: ({ src, alt }) => (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={typeof src === "string" ? src : undefined} alt={alt || ""} loading="lazy" style={{ width: "100%", borderRadius: 14 }} />
                                ),
                            }}
                        >
                            {post.content}
                        </ReactMarkdown>
                        {post.video_url && (
                            <p><a href={post.video_url} target="_blank" rel="noopener noreferrer">Voir la vidéo →</a></p>
                        )}
                        {(post.price_label || post.market_price_label || (post.cta_label && post.cta_href)) && (
                            <div className="bx" style={{ marginTop: 28 }}>
                                {post.market_price_label && <p>Prix du marché : <s>{post.market_price_label}</s></p>}
                                {post.price_label && <p><b>{post.price_label}</b></p>}
                                {post.cta_label && post.cta_href && (
                                    <a className="b bl" href={post.cta_href} {...(externe(post.cta_href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{post.cta_label}</a>
                                )}
                            </div>
                        )}
                        {post.source_urls?.length > 0 && (
                            <>
                                <h2>Sources</h2>
                                <ul>
                                    {post.source_urls.map((source) => (
                                        <li key={source}><a href={source} target="_blank" rel="noopener noreferrer">{source}</a></li>
                                    ))}
                                </ul>
                            </>
                        )}
                        {post.tags?.length > 0 && (
                            <div className="chips" style={{ marginTop: 22 }}>{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                        )}
                    </div>
                </article>
                <div style={{ height: 40 }} />
                <div dangerouslySetInnerHTML={{ __html: appelContact("Un projet d’import ?", "Décrivez-le en deux minutes, réponse sous 12 heures.") }} />
            </SitePage>
        </>
    );
}
