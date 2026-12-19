export function moveCardLight(event: PointerEvent) {
  const cards = [...(event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('.light-card')]
  const boxes = cards.map(card => card.getBoundingClientRect())
  cards.forEach((card, i) => {
    card.style.setProperty('--x', `${event.clientX - boxes[i]!.left}px`)
    card.style.setProperty('--y', `${event.clientY - boxes[i]!.top}px`)
  })
}
