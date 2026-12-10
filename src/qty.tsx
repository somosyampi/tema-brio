'use client'

import { useEffect, useRef, useState } from 'react'

const field = (from: Element | null) => from?.closest('.product-info')?.querySelector<HTMLInputElement>('.buy input') ?? null

// ponytail: a ProductView guarda a quantidade por dentro e só as faixas com desconto a trocam; este cartão de 1 unidade
// escreve no campo dela. Quando o pacote aceitar uma faixa sem desconto, ele sai daqui.
export function QtyOne({ label, note }: { label: string; note?: string }) {
  const button = useRef<HTMLButtonElement>(null)
  const [pressed, setPressed] = useState(true)

  useEffect(() => {
    const input = field(button.current)
    const tiers = button.current?.closest('.product-info')?.querySelector('.tiers')
    if (!input || !tiers) return
    const sync = () => setPressed(input.value === '1' && !tiers.querySelector('[aria-pressed="true"]'))
    const observer = new MutationObserver(sync)
    observer.observe(tiers, { subtree: true, attributeFilter: ['aria-pressed'] })
    input.addEventListener('input', sync)
    sync()
    return () => {
      observer.disconnect()
      input.removeEventListener('input', sync)
    }
  }, [])

  return (
    <button
      ref={button}
      type="button"
      className="qty-one"
      aria-pressed={pressed}
      onClick={() => {
        const input = field(button.current)
        if (!input) return
        // O React ignora input.value = '1': ele só vê a troca pelo setter do protótipo seguida do evento input.
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, '1')
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }}
    >
      <span>
        <strong>{label}</strong>
        {note && <span className="note">{note}</span>}
      </span>
    </button>
  )
}
