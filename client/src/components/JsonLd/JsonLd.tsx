interface Props {
  data: Record<string, unknown>;
}

/** Arama motorları için schema.org yapısal verisi. */
export default function JsonLd({ data }: Props) {
  // `<` kaçışı: film adı veya özet içindeki metin script etiketini kapatamasın
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
