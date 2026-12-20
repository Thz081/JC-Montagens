interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  color?: 'yellow' | 'white' | 'black'
}

export default function LoadingSpinner({
  size = 'md',
  color = 'yellow',
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-4',
  }

  const colorClasses = {
    yellow: 'border-amarelo border-t-transparent',
    white: 'border-white border-t-transparent',
    black: 'border-preto border-t-transparent',
  }

  return (
    <div
      className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-spin`}
      role="status"
      aria-label="Carregando..."
    />
  )
}
