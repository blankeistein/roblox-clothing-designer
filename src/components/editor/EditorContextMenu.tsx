import { Circle, ImagePlus, Square, Trash2, Type } from 'lucide-react'
import type { RefObject } from 'react'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useEditorStore } from '@/features/editor/store/useEditorStore'

type EditorContextMenuProps = {
  contextMenuRef: RefObject<HTMLDivElement | null>
  onAddCircleAtContextPoint: () => void
  onAddRectangleAtContextPoint: () => void
  onAddTextAtContextPoint: () => void
  onCloseContextMenu: () => void
  onDeleteSelection: () => void
  onOpenImagePickerAtContextPoint: () => void
}

export function EditorContextMenu({
  contextMenuRef,
  onAddCircleAtContextPoint,
  onAddRectangleAtContextPoint,
  onAddTextAtContextPoint,
  onCloseContextMenu,
  onDeleteSelection,
  onOpenImagePickerAtContextPoint,
}: EditorContextMenuProps) {
  const contextMenu = useEditorStore((state) => state.contextMenu)

  if (!contextMenu.open) {
    return null
  }

  return (
    <div
      ref={contextMenuRef}
      className="context-menu border border-border bg-card shadow-md"
      style={{ left: contextMenu.x, top: contextMenu.y }}
    >
      {contextMenu.hasSelection ? (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            onDeleteSelection()
            onCloseContextMenu()
          }}
        >
          <Trash2 data-icon="inline-start" />
          Hapus Objek Seleksi
        </Button>
      ) : (
        <>
          <div className="context-menu-label">Insert Objek</div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              onAddRectangleAtContextPoint()
              onCloseContextMenu()
            }}
          >
            <Square data-icon="inline-start" />
            Rectangle
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              onAddCircleAtContextPoint()
              onCloseContextMenu()
            }}
          >
            <Circle data-icon="inline-start" />
            Circle
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              onAddTextAtContextPoint()
              onCloseContextMenu()
            }}
          >
            <Type data-icon="inline-start" />
            Text
          </Button>
          <Separator />
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              onOpenImagePickerAtContextPoint()
              onCloseContextMenu()
            }}
          >
            <ImagePlus data-icon="inline-start" />
            Insert Gambar
          </Button>
        </>
      )}
    </div>
  )
}
