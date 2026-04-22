import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas as FabricCanvas, Circle as FabricCircle, Rect, Textbox } from 'fabric'
import {
  Brush,
  Circle,
  MousePointer2,
  Square,
  Trash2,
  Type,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent
} from '@/components/ui/card'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/ui/menubar'
import { Separator } from '@/components/ui/separator'
import './App.css'

type Tool = 'select' | 'rect' | 'circle' | 'text' | 'clear'

function App() {
  const canvasElementRef = useRef<HTMLCanvasElement | null>(null)
  const canvasContainerRef = useRef<HTMLDivElement | null>(null)
  const fabricCanvasRef = useRef<FabricCanvas | null>(null)
  const canvasSizeRef = useRef({ width: 0, height: 0 })
  const [activeTool, setActiveTool] = useState<Tool>('select')

  useEffect(() => {
    if (!canvasElementRef.current || !canvasContainerRef.current) {
      return
    }

    const fabricCanvas = new FabricCanvas(canvasElementRef.current, {
      backgroundColor: '#ffffff',
      preserveObjectStacking: true,
      selection: true,
    })

    fabricCanvasRef.current = fabricCanvas

    const resizeCanvas = () => {
      const container = canvasContainerRef.current
      if (!container || !fabricCanvasRef.current) {
        return
      }

      const width = Math.max(240, Math.floor(container.clientWidth))
      const height = Math.max(320, Math.floor(container.clientHeight))

      if (
        canvasSizeRef.current.width === width &&
        canvasSizeRef.current.height === height
      ) {
        return
      }

      canvasSizeRef.current = { width, height }

      fabricCanvasRef.current.setDimensions({ width, height })
      fabricCanvasRef.current.requestRenderAll()
    }

    resizeCanvas()

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas()
    })

    resizeObserver.observe(canvasContainerRef.current)

    return () => {
      resizeObserver.disconnect()
      fabricCanvas.dispose()
      fabricCanvasRef.current = null
    }
  }, [])

  const setSelectTool = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) {
      return
    }
    canvas.isDrawingMode = false
    canvas.selection = true
    setActiveTool('select')
  }, [])

  const addRectangle = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) {
      return
    }

    const rect = new Rect({
      fill: '#dbeafe',
      height: 110,
      left: 90,
      rx: 14,
      ry: 14,
      stroke: '#1d4ed8',
      strokeWidth: 2,
      top: 80,
      width: 160,
    })

    canvas.add(rect)
    canvas.setActiveObject(rect)
    canvas.requestRenderAll()
    setActiveTool('rect')
  }, [])

  const addCircle = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) {
      return
    }

    const circle = new FabricCircle({
      fill: '#dcfce7',
      left: 300,
      radius: 65,
      stroke: '#166534',
      strokeWidth: 2,
      top: 120,
    })

    canvas.add(circle)
    canvas.setActiveObject(circle)
    canvas.requestRenderAll()
    setActiveTool('circle')
  }, [])

  const addText = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) {
      return
    }

    const text = new Textbox('Design area', {
      fill: '#111827',
      fontFamily: 'Inter Variable',
      fontSize: 30,
      left: 150,
      top: 240,
      width: 260,
    })

    canvas.add(text)
    canvas.setActiveObject(text)
    canvas.requestRenderAll()
    setActiveTool('text')
  }, [])

  const clearCanvas = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) {
      return
    }

    canvas.clear()
    canvas.backgroundColor = '#ffffff'
    canvas.requestRenderAll()
    setActiveTool('clear')
  }, [])

  return (
    <div className="app-shell bg-background">
      <header className="border-b border-border/70 bg-card/80 px-3 py-3 backdrop-blur md:px-5">
        <Menubar className="w-full justify-start gap-1 overflow-x-auto rounded-2xl border-border/70 bg-card">
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem onClick={clearCanvas}>New Canvas</MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>Insert</MenubarTrigger>
            <MenubarContent>
              <MenubarItem onClick={addRectangle}>Rectangle</MenubarItem>
              <MenubarItem onClick={addCircle}>Circle</MenubarItem>
              <MenubarItem onClick={addText}>Text</MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem onClick={setSelectTool}>Selection Mode</MenubarItem>
              <MenubarItem onClick={clearCanvas}>Clear</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </header>

      <div className="grid min-h-0 flex-1 grid-rows-[auto_1fr] md:grid-cols-[4.75rem_1fr] md:grid-rows-1">
        <aside className="border-b border-border/70 bg-card/70 p-2 md:border-r md:border-b-0 md:p-3">
          <div className="flex h-full flex-row items-center gap-2 overflow-x-auto md:flex-col md:justify-start">
            <Button
              aria-label="Selection tool"
              size="icon-sm"
              variant={activeTool === 'select' ? 'default' : 'outline'}
              onClick={setSelectTool}
            >
              <MousePointer2 />
            </Button>
            <Button
              aria-label="Add rectangle"
              size="icon-sm"
              variant={activeTool === 'rect' ? 'default' : 'outline'}
              onClick={addRectangle}
            >
              <Square />
            </Button>
            <Button
              aria-label="Add circle"
              size="icon-sm"
              variant={activeTool === 'circle' ? 'default' : 'outline'}
              onClick={addCircle}
            >
              <Circle />
            </Button>
            <Button
              aria-label="Add text"
              size="icon-sm"
              variant={activeTool === 'text' ? 'default' : 'outline'}
              onClick={addText}
            >
              <Type />
            </Button>

            <Separator className="hidden md:block" />
            <Separator className="mx-1 md:hidden" orientation="vertical" />

            <Button
              aria-label="Clear canvas"
              size="icon-sm"
              variant={activeTool === 'clear' ? 'destructive' : 'outline'}
              onClick={clearCanvas}
            >
              <Trash2 />
            </Button>
            <Button aria-label="Fabric drawing indicator" size="icon-sm" variant="secondary">
              <Brush />
            </Button>
          </div>
        </aside>

        <main className="canvas-stage p-3 md:p-6">
          <Card className="h-full border border-border/60 bg-card/90 shadow-sm">
            <CardContent className="min-h-0 grow">
              <div ref={canvasContainerRef} className="drawing-area h-full min-h-90 overflow-hidden rounded-3xl border border-border/70 bg-background">
                <canvas ref={canvasElementRef} />
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

export default App
