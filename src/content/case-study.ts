export type Block =
  | { type: 'text'; lead?: string; text?: string } 
  // lead = black, text = grey
  | { type: 'subheading'; text: string }
  | { type: 'list'; items: { title?: string; text: string }[]; numbered?: boolean }
  | { type: 'table'; columns: string[]; rows: string[][] }
  | { type: 'stats'; items: { value: string; label: string }[] }
  | { type: 'figure'; label: string; caption?: string; src?: string }
  | { type: 'callout'; text: string }

export type Section = {
  title: string
  blocks: Block[]
}
