// Pure Server Component for XSS-safe SSR JSON-LD emission
import type { SchemaGraph } from '@/lib/schema/types';
import { serializeJsonLd } from '@/lib/schema/utils';

interface JsonLdProps {
  id: string;
  data: SchemaGraph;
}

export default function JsonLd({ id, data }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
