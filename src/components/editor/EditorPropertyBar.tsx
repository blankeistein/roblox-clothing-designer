import { Layers, Square, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useEditorStore } from '@/features/editor/store/useEditorStore'

type EditorPropertyBarProps = {
  onDeleteSelection: () => void
  onInsertObject: () => void
  selectionLabel: string
}

export function EditorPropertyBar({
  onDeleteSelection,
  onInsertObject,
  selectionLabel,
}: EditorPropertyBarProps) {
  const selectionInfo = useEditorStore((state) => state.selectionInfo)

  return (
    <div className="w-full flex items-center justify-between border-b border-border/70 px-3 py-2 md:px-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Layers className="size-4" />
        <span>{selectionLabel}</span>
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
  )
}
