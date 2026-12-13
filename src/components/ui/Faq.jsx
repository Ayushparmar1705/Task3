import { useState } from 'react'
import Container from './Container.jsx'
import { FaqChevronIcon } from './Icons.jsx'

export function FaqLayout({ heading, children }) {
  return (
    <Container>
      <div className="flex w-full items-center justify-between gap-[48px] max-[991px]:flex-col max-[575px]:gap-y-[32px]">
        <div className="w-[40%] max-[991px]:w-full max-[991px]:max-w-[415px] max-[991px]:text-center">
          {heading}
        </div>
        <div className="w-[50%] max-w-[570px] max-[991px]:w-full">
          <div className="flex flex-col gap-y-[8px]">{children}</div>
        </div>
      </div>
    </Container>
  )
}

export function FaqItem({ defaultOpen = false, question, answer }) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const [isRotated, setIsRotated] = useState(false)

  function handleToggle() {
    setIsOpen((prev) => !prev)
    setIsRotated((prev) => !prev)
  }

  return (
    <div className="flex flex-col rounded-[18px] bg-[var(--color-surface-glass)] p-[24px] max-[991px]:rounded-[12px] max-[575px]:rounded-[10px]">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={handleToggle}
        className="flex w-full cursor-pointer items-start justify-between gap-x-[18px] border-0 bg-transparent p-0 text-left"
      >
        {question}
        <FaqChevronIcon
          className={`mt-[4px] h-4 w-4 min-w-[16px] text-[var(--color-paragraph)] transition-transform duration-400 ease-out ${
            isRotated ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-400 ease-in-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">{answer}</div>
      </div>
    </div>
  )
}
