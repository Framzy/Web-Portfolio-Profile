type Props = {
  src: string;
};

export default function AboutBottomIcon({ src }: Props) {
  return (
    <img
      className="w-full h-auto"
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}
