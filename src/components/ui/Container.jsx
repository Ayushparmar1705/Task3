export default function Container({ children, className = '' }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1200px] px-[20px] max-[991px]:max-w-[840px] max-[575px]:max-w-[460px] ${className}`.trim()}
    >
      {children}
    </div>
  )
}
