interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: 'sm' | 'md' | 'lg'
  showNumber?: boolean
}

export default function StarRating({
  rating,
  maxRating = 5,
  size = 'md',
  showNumber = false,
}: StarRatingProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
  }

  return (
    <div
      role="img"
      aria-label={`Nota ${rating} de ${maxRating}`}
      className={`flex items-center gap-1 ${sizeClasses[size]}`}
    >
      {Array.from({ length: maxRating }).map((_, i) => (
        <span
          key={i}
          className={i < rating ? 'text-amarelo' : 'text-gray-300'}
        >
          ★
        </span>
      ))}
      {showNumber && (
        <span className="text-gray-600 ml-1 text-sm">{rating.toFixed(1)}</span>
      )}
    </div>
  )
}
