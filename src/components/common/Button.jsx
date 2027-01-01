const styles = {
  primary: 'bg-gold-500 text-navy-900 hover:bg-gold-400',
  secondary: 'bg-navy-600 text-white hover:bg-navy-500',
  outline: 'border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-navy-900',
  white: 'bg-white text-navy-700 hover:bg-gray-50',
  ghost: 'text-navy-600 hover:bg-navy-50',
}

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 ${styles[variant] || styles.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}