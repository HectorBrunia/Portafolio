interface TagsProps {
  items: string[];
}

export default function Tags({ items }: TagsProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-[#343a44] px-2.5 py-1 text-xs leading-relaxed text-[#c7ced9]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
