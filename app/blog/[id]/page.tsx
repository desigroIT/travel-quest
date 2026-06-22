import BlogDetailClient from '@/components/BlogDetailClient';
import { blogPosts } from '@/lib/blogData';

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id.toString(),
  }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <BlogDetailClient id={parseInt(id, 10)} />;
}
