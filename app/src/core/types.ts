export type Theme = 'travel' | 'food' | 'nature' | 'animals' | 'town' | 'time' | 'actions' | 'order' | 'staff' | 'climb' | 'talk'
export type Vocab = { id: string; jp: string; en: string; emoji: string; theme: Theme; hook: string; phrase?: 'say' | 'hear' }

export type PrepLine = { jp: string; en: string; price?: string; note?: string }
export type Prep = { id: string; emoji: string; title: string; jpTitle: string; where: string; goal: string; sections: { title: string; note?: string; lines: PrepLine[] }[] }
