import Portfolio from "./portfolio";
import { getSortedPostsData } from "@/lib/posts";

export const metadata = {
  title: "Fabio Canavarro | AI Systems & Embedded Software",
  description:
    "Portfolio of Fabio Canavarro, an EECS undergraduate at National Tsing Hua University (NTHU) specializing in AI systems, embedded software, and Rust systems programming.",
  keywords: [
    "Fabio Canavarro",
    "NTHU EECS",
    "AI Systems",
    "Embedded Software",
    "Rust Developer",
    "Systems Programming",
    "Portfolio",
  ],
};

export default function HomePage() {
  const posts = getSortedPostsData();
  return <Portfolio posts={posts} />;
}
