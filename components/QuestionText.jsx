export default function QuestionText({ text, prefix = null, className = "" }) {
  if (!text) return null;

  const blocks = text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (blocks.length <= 1) {
    return (
      <p className={`whitespace-pre-line ${className}`}>
        {prefix}
        {text}
      </p>
    );
  }

  const command = blocks[blocks.length - 1];
  const passage = blocks.slice(0, -1);

  return (
    <div>
      <div className="space-y-2 rounded-xl border-l-4 border-blue-400 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-blue-500 dark:bg-slate-950/60 dark:text-slate-300">
        {passage.map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
      <p className={`mt-3 whitespace-pre-line ${className}`}>
        {prefix}
        {command}
      </p>
    </div>
  );
}
