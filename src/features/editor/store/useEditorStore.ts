import { create } from 'zustand'

import { CANVAS_HEIGHT, CANVAS_WIDTH } from '@/features/editor/constants'
import type { ContextMenuState, Point, SelectionInfo, Tool } from '@/features/editor/types'

type ContextMenuPayload = Omit<ContextMenuState, 'open'>

type EditorStore = {
  activeTool: Tool
  zoom: number
  selectionInfo: SelectionInfo | null
  contextMenu: ContextMenuState
  insertPoint: Point
  setActiveTool: (tool: Tool) => void
  setZoom: (zoom: number) => void
  setSelectionInfo: (selectionInfo: SelectionInfo | null) => void
  openContextMenu: (payload: ContextMenuPayload) => void
  closeContextMenu: () => void
  setInsertPoint: (point: Point) => void
}

const initialContextMenuState: ContextMenuState = {
  open: false,
  x: 0,
  y: 0,
  canvasX: CANVAS_WIDTH / 2,
  canvasY: CANVAS_HEIGHT / 2,
  hasSelection: false,
}

export const useEditorStore = create<EditorStore>((set) => ({
  activeTool: 'select',
  zoom: 1,
  selectionInfo: null,
  contextMenu: initialContextMenuState,
  insertPoint: { x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 },
  setActiveTool: (activeTool) => {
    set({ activeTool })
  },
  setZoom: (zoom) => {
    set({ zoom })
  },
  setSelectionInfo: (selectionInfo) => {
    set({ selectionInfo })
  },
  openContextMenu: (payload) => {
    set({
      contextMenu: {
        ...payload,
        open: true,
      },
    })
  },
  closeContextMenu: () => {
    set((state) => ({
      contextMenu: {
        ...state.contextMenu,
        open: false,
      },
    }))
  },
  setInsertPoint: (insertPoint) => {
    set({ insertPoint })
  },
}))
