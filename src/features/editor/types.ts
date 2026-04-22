export type Tool = 'select' | 'rect' | 'circle' | 'text' | 'clear'

export type Point = {
  x: number
  y: number
}

export type SelectionInfo = {
  type: string
  x: number
  y: number
  width: number
  height: number
}

export type ContextMenuState = {
  open: boolean
  x: number
  y: number
  canvasX: number
  canvasY: number
  hasSelection: boolean
}
