import { useCallback, useEffect, useMemo, useRef } from 'react'
import type { ChangeEvent, MouseEvent } from 'react'
import {
  Canvas as FabricCanvas,
  Circle as FabricCircle,
  FabricObject,
  FabricImage,
  Point as FabricPoint,
  Rect,
  Textbox,
} from 'fabric'

import { CANVAS_HEIGHT, CANVAS_WIDTH } from '@/features/editor/constants'
import { useEditorStore } from '@/features/editor/store/useEditorStore'
import type { Point } from '@/features/editor/types'

export function useRobloxEditor() {
  const canvasElementRef = useRef<HTMLCanvasElement | null>(null)
  const canvasContainerRef = useRef<HTMLDivElement | null>(null)
  const contextMenuRef = useRef<HTMLDivElement | null>(null)
  const imageInputRef = useRef<HTMLInputElement | null>(null)
  const fabricCanvasRef = useRef<FabricCanvas | null>(null)

  const activeTool = useEditorStore((state) => state.activeTool)
  const zoom = useEditorStore((state) => state.zoom)
  const selectionInfo = useEditorStore((state) => state.selectionInfo)
  const contextMenu = useEditorStore((state) => state.contextMenu)
  const insertPoint = useEditorStore((state) => state.insertPoint)
  const setActiveTool = useEditorStore((state) => state.setActiveTool)
  const setZoom = useEditorStore((state) => state.setZoom)
  const setSelectionInfo = useEditorStore((state) => state.setSelectionInfo)
  const showContextMenu = useEditorStore((state) => state.openContextMenu)
  const closeContextMenu = useEditorStore((state) => state.closeContextMenu)
  const setInsertPoint = useEditorStore((state) => state.setInsertPoint)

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
    fabricCanvas.setDimensions({ width: CANVAS_WIDTH, height: CANVAS_HEIGHT })
    fabricCanvas.setZoom(1)
    fabricCanvas.requestRenderAll()

    const updateSelection = () => {
      const selectedObject = fabricCanvas.getActiveObject()

      if (!selectedObject) {
        setSelectionInfo(null)
        return
      }

      setSelectionInfo({
        type: selectedObject.type ?? 'object',
        x: Math.round(selectedObject.left ?? 0),
        y: Math.round(selectedObject.top ?? 0),
        width: Math.round((selectedObject.width ?? 0) * (selectedObject.scaleX ?? 1)),
        height: Math.round((selectedObject.height ?? 0) * (selectedObject.scaleY ?? 1)),
      })
    }

    fabricCanvas.on('selection:created', updateSelection)
    fabricCanvas.on('selection:updated', updateSelection)
    fabricCanvas.on('selection:cleared', updateSelection)
    fabricCanvas.on('object:modified', updateSelection)

    return () => {
      fabricCanvas.off('selection:created', updateSelection)
      fabricCanvas.off('selection:updated', updateSelection)
      fabricCanvas.off('selection:cleared', updateSelection)
      fabricCanvas.off('object:modified', updateSelection)
      fabricCanvas.dispose()
      fabricCanvasRef.current = null
    }
  }, [setSelectionInfo])

  useEffect(() => {
    if (!contextMenu.open) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      const targetNode = event.target as Node
      if (contextMenuRef.current?.contains(targetNode)) {
        return
      }
      closeContextMenu()
    }

    window.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [closeContextMenu, contextMenu.open])

  const setSelectTool = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) {
      return
    }

    canvas.isDrawingMode = false
    canvas.selection = true
    setActiveTool('select')
  }, [setActiveTool])

  const addObjectToCanvas = useCallback(
    (object: Rect | FabricCircle | Textbox | FabricImage) => {
      const canvas = fabricCanvasRef.current
      if (!canvas) {
        return
      }

      canvas.add(object)
      canvas.setActiveObject(object)
      canvas.requestRenderAll()
    },
    []
  )

  const addRectangleAt = useCallback(
    (position?: Point) => {
      const targetX = position?.x ?? CANVAS_WIDTH * 0.3
      const targetY = position?.y ?? CANVAS_HEIGHT * 0.3

      const rectangle = new Rect({
        fill: '#dbeafe',
        height: 110,
        left: targetX - 80,
        rx: 14,
        ry: 14,
        stroke: '#1d4ed8',
        strokeWidth: 2,
        top: targetY - 55,
        width: 160,
      })

      addObjectToCanvas(rectangle)
      setActiveTool('rect')
    },
    [addObjectToCanvas, setActiveTool]
  )

  const addCircleAt = useCallback(
    (position?: Point) => {
      const targetX = position?.x ?? CANVAS_WIDTH * 0.62
      const targetY = position?.y ?? CANVAS_HEIGHT * 0.42

      const circle = new FabricCircle({
        fill: '#dcfce7',
        left: targetX - 65,
        radius: 65,
        stroke: '#166534',
        strokeWidth: 2,
        top: targetY - 65,
      })

      addObjectToCanvas(circle)
      setActiveTool('circle')
    },
    [addObjectToCanvas, setActiveTool]
  )

  const addTextAt = useCallback(
    (position?: Point) => {
      const targetX = position?.x ?? CANVAS_WIDTH * 0.28
      const targetY = position?.y ?? CANVAS_HEIGHT * 0.58

      const text = new Textbox('Design area', {
        fill: '#111827',
        fontFamily: 'Inter Variable',
        fontSize: 30,
        left: targetX,
        top: targetY,
        width: 260,
      })

      addObjectToCanvas(text)
      setActiveTool('text')
    },
    [addObjectToCanvas, setActiveTool]
  )

  const addRectangle = useCallback(() => {
    addRectangleAt()
  }, [addRectangleAt])

  const addCircle = useCallback(() => {
    addCircleAt()
  }, [addCircleAt])

  const addText = useCallback(() => {
    addTextAt()
  }, [addTextAt])

  const deleteSelectedObject = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) {
      return
    }

    const selectedObject = canvas.getActiveObject()
    if (!selectedObject) {
      return
    }

    if (
      selectedObject.type === 'activeSelection' &&
      'getObjects' in selectedObject &&
      typeof selectedObject.getObjects === 'function'
    ) {
      const selectedObjects = selectedObject.getObjects()
      canvas.discardActiveObject()
      selectedObjects.forEach((object: FabricObject) => {
        canvas.remove(object)
      })
    } else {
      canvas.remove(selectedObject)
    }

    canvas.discardActiveObject()
    canvas.requestRenderAll()
    setSelectionInfo(null)
    setActiveTool('select')
  }, [setActiveTool, setSelectionInfo])

  const applyZoom = useCallback(
    (nextZoom: number) => {
      const canvas = fabricCanvasRef.current
      if (!canvas) {
        return
      }

      const clampedZoom = Math.max(0.25, Math.min(nextZoom, 3))
      const centerPoint = new FabricPoint(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2)
      canvas.zoomToPoint(centerPoint, clampedZoom)
      canvas.requestRenderAll()
      setZoom(clampedZoom)
    },
    [setZoom]
  )

  const zoomIn = useCallback(() => {
    applyZoom(zoom + 0.1)
  }, [applyZoom, zoom])

  const zoomOut = useCallback(() => {
    applyZoom(zoom - 0.1)
  }, [applyZoom, zoom])

  const resetZoom = useCallback(() => {
    applyZoom(1)
  }, [applyZoom])

  useEffect(() => {
    const handleDeleteFromKeyboard = (event: KeyboardEvent) => {
      if (event.key !== 'Delete') {
        return
      }

      const target = event.target as HTMLElement | null
      const tagName = target?.tagName.toLowerCase()
      const isTypingField =
        tagName === 'input' ||
        tagName === 'textarea' ||
        Boolean(target?.isContentEditable)

      if (isTypingField) {
        return
      }

      const canvas = fabricCanvasRef.current
      if (!canvas) {
        return
      }

      const selectedObject = canvas.getActiveObject()
      if (!selectedObject) {
        return
      }

      if ('isEditing' in selectedObject && Boolean(selectedObject.isEditing)) {
        return
      }

      event.preventDefault()
      deleteSelectedObject()
    }

    window.addEventListener('keydown', handleDeleteFromKeyboard)
    return () => {
      window.removeEventListener('keydown', handleDeleteFromKeyboard)
    }
  }, [deleteSelectedObject])

  useEffect(() => {
    const handleWheelZoom = (event: WheelEvent) => {
      if (!event.ctrlKey) {
        return
      }

      const canvasHost = canvasContainerRef.current
      const canvas = fabricCanvasRef.current
      if (!canvasHost || !canvas) {
        return
      }

      const bounds = canvasHost.getBoundingClientRect()
      const isInsideCanvas =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom

      if (!isInsideCanvas) {
        return
      }

      event.preventDefault()
      const delta = event.deltaY > 0 ? -0.1 : 0.1
      applyZoom(zoom + delta)
    }

    window.addEventListener('wheel', handleWheelZoom, { passive: false })
    return () => {
      window.removeEventListener('wheel', handleWheelZoom)
    }
  }, [applyZoom, zoom])

  const openImagePicker = useCallback(
    (position?: Point) => {
      if (!imageInputRef.current) {
        return
      }

      if (position) {
        setInsertPoint(position)
      }

      imageInputRef.current.click()
    },
    [setInsertPoint]
  )

  const insertImageFromFile = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      event.target.value = ''

      if (!file) {
        return
      }

      const dataUrl = await file.arrayBuffer().then((buffer) => {
        const bytes = new Uint8Array(buffer)
        let binary = ''

        for (const value of bytes) {
          binary += String.fromCharCode(value)
        }

        return `data:${file.type};base64,${btoa(binary)}`
      })

      const image = await FabricImage.fromURL(dataUrl)
      const imageWidth = image.width ?? 1
      const imageHeight = image.height ?? 1
      const maxSize = 230
      const scale = Math.min(maxSize / imageWidth, maxSize / imageHeight, 1)

      image.set({
        left: insertPoint.x,
        originX: 'center',
        originY: 'center',
        scaleX: scale,
        scaleY: scale,
        top: insertPoint.y,
      })

      addObjectToCanvas(image)
      setActiveTool('select')
    },
    [addObjectToCanvas, insertPoint.x, insertPoint.y, setActiveTool]
  )

  const clearCanvas = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) {
      return
    }

    canvas.clear()
    canvas.backgroundColor = '#ffffff'
    canvas.requestRenderAll()
    setSelectionInfo(null)
    setActiveTool('clear')
  }, [setActiveTool, setSelectionInfo])

  const openContextMenu = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      event.preventDefault()
      const canvas = fabricCanvasRef.current
      if (!canvas) {
        return
      }

      const bounds = event.currentTarget.getBoundingClientRect()
      const x = Math.max(8, Math.min(event.clientX - bounds.left, bounds.width - 8))
      const y = Math.max(8, Math.min(event.clientY - bounds.top, bounds.height - 8))

      const canvasX = Math.max(0, Math.min(Math.round(event.clientX - bounds.left), CANVAS_WIDTH))
      const canvasY = Math.max(0, Math.min(Math.round(event.clientY - bounds.top), CANVAS_HEIGHT))

      setInsertPoint({ x: canvasX, y: canvasY })

      showContextMenu({
        x,
        y,
        canvasX,
        canvasY,
        hasSelection: Boolean(canvas.getActiveObject()),
      })
    },
    [setInsertPoint, showContextMenu]
  )

  const selectionLabel = useMemo(() => {
    if (!selectionInfo) {
      return 'Tidak ada objek dipilih'
    }

    return `Objek ${selectionInfo.type} • x:${selectionInfo.x} y:${selectionInfo.y} • ${selectionInfo.width}x${selectionInfo.height}`
  }, [selectionInfo])

  const addRectangleAtContextPoint = useCallback(() => {
    addRectangleAt({ x: contextMenu.canvasX, y: contextMenu.canvasY })
  }, [addRectangleAt, contextMenu.canvasX, contextMenu.canvasY])

  const addCircleAtContextPoint = useCallback(() => {
    addCircleAt({ x: contextMenu.canvasX, y: contextMenu.canvasY })
  }, [addCircleAt, contextMenu.canvasX, contextMenu.canvasY])

  const addTextAtContextPoint = useCallback(() => {
    addTextAt({ x: contextMenu.canvasX, y: contextMenu.canvasY })
  }, [addTextAt, contextMenu.canvasX, contextMenu.canvasY])

  const openImagePickerAtContextPoint = useCallback(() => {
    openImagePicker({ x: contextMenu.canvasX, y: contextMenu.canvasY })
  }, [contextMenu.canvasX, contextMenu.canvasY, openImagePicker])

  return {
    activeTool,
    closeContextMenu,
    contextMenu,
    contextMenuRef,
    imageInputRef,
    canvasElementRef,
    canvasContainerRef,
    selectionInfo,
    selectionLabel,
    addCircle,
    addCircleAt,
    addCircleAtContextPoint,
    addRectangle,
    addRectangleAt,
    addRectangleAtContextPoint,
    addText,
    addTextAt,
    addTextAtContextPoint,
    clearCanvas,
    deleteSelectedObject,
    insertImageFromFile,
    openContextMenu,
    openImagePicker,
    openImagePickerAtContextPoint,
    setSelectTool,
    zoom,
    zoomIn,
    zoomOut,
    resetZoom,
  }
}
