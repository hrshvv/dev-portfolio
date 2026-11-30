interface FormattedTextProps {
  text: string;
}

export function FormattedText({ text }: FormattedTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong
              key={i}
              className="font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <strong
              key={i}
              className="font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {part.slice(1, -1)}
            </strong>
          );
        }
        return part;
      })}
    </>
  );
}
