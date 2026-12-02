import { productNameSegments } from "lib/internal-links";

export function LinkedCopy({
  text,
  color = "var(--terra-deep)",
}: {
  text: string;
  color?: string;
}) {
  return productNameSegments(text).map((part, index) =>
    part.href ? (
      <a key={`${part.text}-${index}`} href={part.href} style={{ color }}>
        {part.text}
      </a>
    ) : (
      part.text
    ),
  );
}

export function LinkedFirstPhrase({
  text,
  phrase,
  href,
  color = "var(--terra-deep)",
}: {
  text: string;
  phrase: string;
  href: string;
  color?: string;
}) {
  const index = text.toLowerCase().indexOf(phrase.toLowerCase());
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <a href={href} style={{ color }}>
        {text.slice(index, index + phrase.length)}
      </a>
      {text.slice(index + phrase.length)}
    </>
  );
}
