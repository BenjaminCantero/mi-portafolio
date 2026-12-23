function Shot({ shot, className }) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={shot.avif} sizes={shot.sizes} />
      <source type="image/webp" srcSet={shot.webp} sizes={shot.sizes} />
      <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
    </picture>
  );
}

export default Shot;
