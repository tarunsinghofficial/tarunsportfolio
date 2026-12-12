type Props = {
  id?: string;
  title: string;
  /** Mono aside shown at the right, e.g. a fake shell command. */
  aside?: React.ReactNode;
  as?: "h1" | "h2";
};

export default function SectionHeading({ id, title, aside, as: Tag = "h2" }: Props) {
  return (
    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-3">
      <Tag id={id} className="text-[clamp(40px,5vw,72px)] font-semibold leading-none tracking-[-0.03em]">
        {title}
      </Tag>
      {aside && <span className="font-mono text-sm text-muted">{aside}</span>}
    </div>
  );
}
