import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PublicShell } from "@/components/layout/public-shell";
import { BlogList } from "@/features/blogs/blog-list";
import { sampleBlogPosts } from "@/features/blogs/sample-blogs";
import type { BlogPost } from "@/features/blogs/types";
import type { SocialLink } from "@/features/site-settings/types";
import { contactContent } from "@/features/site-settings/public-content";
import {
  fetchPublicPortfolio,
  fetchPublishedBlogs,
  type PublicPortfolioBundle,
} from "@/lib/portfolio-api";

export const Route = createFileRoute("/blogs")({
  head: () => ({
    meta: [
      { title: "Design Journal — Ali Nawar" },
      {
        name: "description",
        content:
          "Articles and insights on logo design, visual identity systems, and brand strategy by Ali Nawar.",
      },
    ],
  }),
  component: BlogsPage,
});

function BlogsPage() {
  const [posts, setPosts] = useState<BlogPost[]>(sampleBlogPosts);
  const [socialLinks, setSocialLinks] = useState<readonly SocialLink[]>(contactContent.socialLinks);
  const [brand, setBrand] = useState<PublicPortfolioBundle["brand"]>({
    name: "Ali Nwar",
    subtitle: "Graphic designer",
  });

  useEffect(() => {
    let active = true;
    void Promise.all([fetchPublishedBlogs(), fetchPublicPortfolio()]).then(
      ([blogsRes, portfolioRes]) => {
        if (!active) return;
        setPosts(blogsRes.posts);
        setSocialLinks(portfolioRes.contact.socialLinks);
        setBrand(portfolioRes.brand);
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return (
    <PublicShell socialLinks={socialLinks} brand={brand}>
      <BlogList posts={posts} />
    </PublicShell>
  );
}

// import { createFileRoute } from "@tanstack/react-router";
// import { PublicShell } from "@/components/layout/public-shell";
// import { BlogList } from "@/features/blogs/blog-list";
// import { sampleBlogPosts } from "@/features/blogs/sample-blogs";
// import { contactContent } from "@/features/site-settings/public-content";

// export const Route = createFileRoute("/blogs")({
//   head: () => ({
//     meta: [
//       { title: "Design Journal — Ali Nwar" },
//       {
//         name: "description",
//         content:
//           "Articles and insights on logo design, visual identity systems, and brand strategy by Ali Nwar.",
//       },
//     ],
//   }),
//   component: BlogsPage,
// });

// function BlogsPage() {
//   return (
//     <PublicShell socialLinks={contactContent.socialLinks}>
//       <BlogList posts={sampleBlogPosts} />
//     </PublicShell>
//   );
// }
