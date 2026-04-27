const PillSectionBadge = ({ text, size }: { text: string; size?: number }) => {
  return (
    <span
      className={`inline-block px-4 py-1.5 rounded-full bg-[#1A56FF]/10 text-[#1A56FF] ${size ? `lg:text-[${size}px] text-xs` : "text-xs"} font-semibold border border-primary/30`}
    >
      {text}
    </span>
  );
};

export default PillSectionBadge;
