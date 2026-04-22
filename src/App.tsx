import { Card, CardContent } from '@/components/ui/card'

import { EditorContextMenu } from '@/components/editor/EditorContextMenu'
import { EditorMenubar } from '@/components/editor/EditorMenubar'
import { EditorPropertyBar } from '@/components/editor/EditorPropertyBar'
import { EditorToolbar } from '@/components/editor/EditorToolbar'
import { useRobloxEditor } from '@/features/editor/hooks/useRobloxEditor'
import './App.css'

function App() {
  const {
    addCircle,
    addCircleAtContextPoint,
    addRectangle,
    addRectangleAtContextPoint,
    addText,
    addTextAtContextPoint,
    canvasContainerRef,
    clearCanvas,
    closeContextMenu,
    contextMenuRef,
    deleteSelectedObject,
    imageInputRef,
    insertImageFromFile,
    openContextMenu,
    openImagePicker,
    openImagePickerAtContextPoint,
    resetZoom,
    selectionLabel,
    setSelectTool,
    zoom,
    zoomIn,
    zoomOut,
    canvasElementRef,
  } = useRobloxEditor()

  return (
    <div className="app-shell bg-background">
      <input
        ref={imageInputRef}
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        className="hidden"
        type="file"
        onChange={insertImageFromFile}
      />

      <EditorMenubar
        onAddCircle={addCircle}
        onAddRectangle={addRectangle}
        onAddText={addText}
        onClearCanvas={clearCanvas}
        onOpenImagePicker={() => {
          openImagePicker()
        }}
        onSelectTool={setSelectTool}
      />

      <div className="grid min-h-0 flex-1 grid-rows-[auto_1fr] md:grid-cols-[4.75rem_1fr] md:grid-rows-1">
        <EditorToolbar
          onAddCircle={addCircle}
          onAddRectangle={addRectangle}
          onAddText={addText}
          onClearCanvas={clearCanvas}
          onSelectTool={setSelectTool}
        />

        <main className="canvas-stage p-3 md:p-6">
          <Card className="h-full gap-0 overflow-hidden border border-border/60 bg-card/90 py-0 shadow-sm">
            <EditorPropertyBar
              onDeleteSelection={deleteSelectedObject}
              onInsertObject={addRectangle}
              onResetZoom={resetZoom}
              onZoomIn={zoomIn}
              onZoomOut={zoomOut}
              selectionLabel={selectionLabel}
              zoom={zoom}
            />

            <CardContent className="min-h-0 grow px-0">
              <div className="canvas-wrap">
                <div
                  ref={canvasContainerRef}
                  className="drawing-area overflow-hidden border border-border/70 bg-background"
                  onContextMenu={openContextMenu}
                >
                  <EditorContextMenu
                    contextMenuRef={contextMenuRef}
                    onAddCircleAtContextPoint={addCircleAtContextPoint}
                    onAddRectangleAtContextPoint={addRectangleAtContextPoint}
                    onAddTextAtContextPoint={addTextAtContextPoint}
                    onCloseContextMenu={closeContextMenu}
                    onDeleteSelection={deleteSelectedObject}
                    onOpenImagePickerAtContextPoint={openImagePickerAtContextPoint}
                  />

                  <canvas ref={canvasElementRef} />
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

export default App
