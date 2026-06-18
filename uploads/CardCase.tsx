interface CardCaseProps {
  image: string;
  name: string;
  description: string;
  tag: string;
}

export default function CardCase({ image, name, description, tag }: CardCaseProps) {
  return (
    <div
      className="group overflow-hidden rounded-2xl transition-all duration-350 hover:border-[rgba(157,114,255,0.3)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] hover:scale-[1.03]"
      style={{
        background: 'rgba(255, 255, 255, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      {/* Thumbnail */}
      <div className="h-[200px] overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-all duration-300 group-hover:brightness-110"
          loading="lazy"
        />
      </div>
      {/* Content */}
      <div className="p-6 flex flex-col gap-3">
        <h3 className="text-white font-bold text-xl">{name}</h3>
        <p className="text-[rgba(255,255,255,0.6)] text-sm leading-relaxed">{description}</p>
        <span
          className="inline-block self-start px-3 py-1 rounded text-[11px] font-medium uppercase tracking-wider"
          style={{
            background: 'rgba(157, 114, 255, 0.12)',
            color: '#9D72FF',
            border: '1px solid rgba(157, 114, 255, 0.25)',
          }}
        >
          {tag}
        </span>
      </div>
    </div>
  );
}
