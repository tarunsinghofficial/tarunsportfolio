import { MDXRemote } from "next-mdx-remote/rsc";
import React from "react";

const components = {
    h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h1 className="text-3xl font-bold text-ink mt-10 mb-4" {...props} />
    ),
    h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h2 className="text-2xl font-bold text-ink mt-8 mb-3" {...props} />
    ),
    h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h3 className="text-xl font-semibold text-ink mt-6 mb-2" {...props} />
    ),
    h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h4 className="text-lg font-semibold text-ink mt-5 mb-2" {...props} />
    ),
    p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
        <p className="leading-relaxed mb-4" style={{ color: "#3a3a35" }} {...props} />
    ),
    a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
        <a
            className="text-accent underline underline-offset-2 hover:text-accent-deep transition-colors"
            target="_blank"
            rel="noopener noreferrer"
            {...props}
        />
    ),
    ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
        <ul className="list-disc list-inside space-y-1.5 mb-4 ml-2" style={{ color: "#3a3a35" }} {...props} />
    ),
    ol: (props: React.OlHTMLAttributes<HTMLOListElement>) => (
        <ol className="list-decimal list-inside space-y-1.5 mb-4 ml-2" style={{ color: "#3a3a35" }} {...props} />
    ),
    li: (props: React.LiHTMLAttributes<HTMLLIElement>) => (
        <li className="leading-relaxed" style={{ color: "#3a3a35" }} {...props} />
    ),
    blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
        <blockquote
            className="border-l-2 border-accent pl-4 py-1 my-4 italic bg-accent-soft rounded-r-lg"
            style={{ color: "#3a3a35" }}
            {...props}
        />
    ),
    code: (props: React.HTMLAttributes<HTMLElement>) => (
        <code
            className="bg-zinc-100 text-accent-deep text-sm px-1.5 py-0.5 rounded font-mono border border-line"
            {...props}
        />
    ),
    pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
        <pre
            className="bg-paper text-ink border border-line rounded-xl p-4 my-4 overflow-x-auto text-sm [&>code]:bg-transparent [&>code]:text-ink [&>code]:border-0 [&>code]:p-0"
            {...props}
        />
    ),
    strong: (props: React.HTMLAttributes<HTMLElement>) => (
        <strong className="text-ink font-semibold" {...props} />
    ),
    em: (props: React.HTMLAttributes<HTMLElement>) => (
        <em className="italic" style={{ color: "#3a3a35" }} {...props} />
    ),
    hr: () => <hr className="border-line my-8" />,
    table: (props: React.HTMLAttributes<HTMLTableElement>) => (
        <div className="overflow-x-auto my-4">
            <table className="w-full border-collapse text-sm" style={{ color: "#3a3a35" }} {...props} />
        </div>
    ),
    th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
        <th className="border border-line bg-paper px-4 py-2 text-left font-semibold text-ink" {...props} />
    ),
    td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
        <td className="border border-line px-4 py-2" style={{ color: "#3a3a35" }} {...props} />
    ),
};

export default function BlogContent({ source }: { source: string }) {
    return (
        <article className="max-w-none">
            <MDXRemote source={source} components={components} />
        </article>
    );
}
