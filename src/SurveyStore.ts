// Node/Express + TypeScript survey API (build variant 2)

export interface Survey {
  id: number
  name: string
  rating?: string
}

const items: Survey[] = []
let seq = 0

export function all(): Survey[] {
  return items
}

export function add(name: string): Survey {
  const item: Survey = { id: ++seq, name }
  items.push(item)
  return item
}
