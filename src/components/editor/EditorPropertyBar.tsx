import { Layers, Minus, Plus, Square, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useEditorStore } from '@/features/editor/store/useEditorStore'

type EditorPropertyBarProps = {
  onDeleteSelection: () => void
  onInsertObject: () => void
  onResetZoom: () => void
  onZoomIn: () => void
  onZoomOut: () => void
  selectionLabel: string
  zoom: number
}

export function EditorPropertyBar({
  onDeleteSelection,
  onInsertObject,
  onResetZoom,
  onZoomIn,
  onZoomOut,
  selectionLabel,
  zoom,
}: EditorPropertyBarProps) {
  const selectionInfo = useEditorStore((state) => state.selectionInfo)

  return (
    <div className="w-full flex items-center justify-between border-b border-border/70 px-3 py-2 md:px-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Layers className="size-4" />
        <span>{selectionLabel}</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 rounded-2xl border border-border/70 px-1 py-1">
          <Button aria-label="Zoom out" size="icon-xs" variant="ghost" onClick={onZoomOut}>
            <Minus />
          </Button>
          <Button
            className="min-w-14 px-2"
            size="xs"
            variant="ghost"
            onClick={onResetZoom}
          >
            {Math.round(zoom * 100)}%
          </Button>
          <Button aria-label="Zoom in" size="icon-xs" variant="ghost" onClick={onZoomIn}>
            <Plus />
          </Button>
        </div>

        {selectionInfo ? (
          <Button size="sm" variant="outline" onClick={onDeleteSelection}>
            <Trash2 data-icon="inline-start" />
            Hapus Objek
          </Button>
        ) : (
          <Button size="sm" variant="outline" onClick={onInsertObject}>
            <Square data-icon="inline-start" />
            Insert Objek
          </Button>
        )}
      </div>
    </div>
  )
}
