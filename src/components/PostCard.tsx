import Image from 'next/image';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { imageSrc, type Entry } from '@/lib/content';

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit', timeZone: 'Asia/Dubai' });

export function PostCard({ post, as: Heading = 'h3' }: { post: Entry; as?: 'h2' | 'h3' }) {
  const src = imageSrc(post.featured_image);
  return (
    <article className="group h-full overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:shadow-[0_12px_30px_-12px_rgba(10,37,82,0.3)]">
      <Link href={post.path} className="flex h-full flex-col">
        <div className="img-fallback relative aspect-[16/9]">
          {src && (
            <Image
              src={src}
              alt={post.featured_image?.alt || post.title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-300 group-hover:scale-[1.03]"
            />
          )}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <Heading className="line-clamp-2 font-bold leading-snug text-navy-900 group-hover:text-leaf-600">{post.title}</Heading>
          <p className="mt-auto flex items-center gap-1.5 pt-3 text-[0.82rem] text-muted">
            <Calendar className="h-3.5 w-3.5 text-leaf-600" aria-hidden="true" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
        </div>
      </Link>
    </article>
  );
}
