import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { buildGraph, buildWebPageNode } from '@/lib/schema';
import ReviewFormClient from './ReviewFormClient';

const PAGE_PATH = '/review';

export const metadata = buildMetadata({
  title: 'Leave a Review | Cheapest Car Insurance Tulsa',
  absoluteTitle: true,
  description: 'Share your customer experience with Cheapest Car Insurance Tulsa.',
  path: PAGE_PATH,
  noIndex: true,
});

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Leave a Review | Cheapest Car Insurance Tulsa',
    description: 'Customer feedback form for Cheapest Car Insurance Tulsa.',
    hasBreadcrumb: false,
  }),
]);

export default function ReviewPage() {
  return (
    <>
      <JsonLd id="schema-page" data={pageGraph} />
      <ReviewFormClient />
    </>
  );
}
