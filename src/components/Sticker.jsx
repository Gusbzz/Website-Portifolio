import { useId } from 'react'

/** Selo circular com texto girando. */
export default function Sticker({ text, className = '', children }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={`sticker ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="sticker-ring">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="sticker-core">{children}</span>
    </div>
  )
}
