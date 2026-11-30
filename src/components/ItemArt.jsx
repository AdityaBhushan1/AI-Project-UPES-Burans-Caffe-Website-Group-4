import { useState } from 'react'

/**
 * Menu item artwork.
 *
 * Prefers a real photograph at /images/menu/photos/<slug>.jpg if one has
 * been dropped in; otherwise falls back to the drawn SVG that ships with
 * the site. Drop a file in, refresh, and it appears — no code change.
 */
export default function ItemArt({ slug, alt = '', className = '' }) {
  const [usePhoto, setUsePhoto] = useState(true)
  const src = usePhoto
    ? `/images/menu/photos/${slug}.jpg`
    : `/images/menu/${slug}.svg`

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      width="400"
      height="500"
      loading="lazy"
      decoding="async"
      onError={() => usePhoto && setUsePhoto(false)}
    />
  )
}
