interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({ index, title, description, className = 'mb-10' }: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="font-mono-tech text-xs font-semibold tracking-wider text-[#5a37d1] dark:text-[#8a63fe] mb-2">
        {index}
      </p>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#14161b] dark:text-[#f8f8f8] text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[#595d69] dark:text-[#9fa4b2]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
