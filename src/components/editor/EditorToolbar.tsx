import { Brush, Circle, MousePointer2, Square, Trash2, Type } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useEditorStore } from '@/features/editor/store/useEditorStore'

type EditorToolbarProps = {
  onAddCircle: () => void
  onAddRectangle: () => void
  onAddText: () => void
  onClearCanvas: () => void
  onSelectTool: () => void
}

export function EditorToolbar({
  onAddCircle,
  onAddRectangle,
  onAddText,
  onClearCanvas,
  onSelectTool,
}: EditorToolbarProps) {
  const activeTool = useEditorStore((state) => state.activeTool)

  return (
    <aside className="border-b border-border/70 bg-card/70 p-2 md:border-r md:border-b-0 md:p-3">
      <div className="flex h-full flex-row items-center gap-2 overflow-x-auto md:flex-col md:justify-start">
        <Button
          aria-label="Selection tool"
          size="icon-sm"
          variant={activeTool === 'select' ? 'default' : 'outline'}
          onClick={onSelectTool}
        >
          <MousePointer2 />
        </Button>
        <Button
          aria-label="Add rectangle"
          size="icon-sm"
          variant={activeTool === 'rect' ? 'default' : 'outline'}
          onClick={onAddRectangle}
        >
          <Square />
        </Button>
        <Button
          aria-label="Add circle"
          size="icon-sm"
          variant={activeTool === 'circle' ? 'default' : 'outline'}
          onClick={onAddCircle}
        >
          <Circle />
        </Button>
        <Button
          aria-label="Add text"
          size="icon-sm"
          variant={activeTool === 'text' ? 'default' : 'outline'}
          onClick={onAddText}
        >
          <Type />
        </Button>

        <Separator className="hidden md:block" />
        <Separator className="mx-1 md:hidden" orientation="vertical" />

        <Button
          aria-label="Clear canvas"
          size="icon-sm"
          variant={activeTool === 'clear' ? 'destructive' : 'outline'}
          onClick={onClearCanvas}
        >
          <Trash2 />
        </Button>
        <Button aria-label="Fabric drawing indicator" size="icon-sm" variant="secondary">
          <Brush />
        </Button>
      </div>
    </aside>
  )
}
