import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar'

type EditorMenubarProps = {
  onAddCircle: () => void
  onAddRectangle: () => void
  onAddText: () => void
  onClearCanvas: () => void
  onOpenImagePicker: () => void
  onSelectTool: () => void
}

export function EditorMenubar({
  onAddCircle,
  onAddRectangle,
  onAddText,
  onClearCanvas,
  onOpenImagePicker,
  onSelectTool,
}: EditorMenubarProps) {
  return (
    <header className="border-b border-border/70 bg-card/80 px-3 py-3 backdrop-blur md:px-5">
      <Menubar className="w-full justify-start gap-1 overflow-x-auto rounded-2xl border-border/70 bg-card">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={onClearCanvas}>New Canvas</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>Insert</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={onAddRectangle}>Rectangle</MenubarItem>
            <MenubarItem onClick={onAddCircle}>Circle</MenubarItem>
            <MenubarItem onClick={onAddText}>Text</MenubarItem>
            <MenubarItem onClick={onOpenImagePicker}>Image</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={onSelectTool}>Selection Mode</MenubarItem>
            <MenubarItem onClick={onClearCanvas}>Clear</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarSub>
              <MenubarSubTrigger>Overlay</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>Shirt</MenubarItem>
                <MenubarItem>Pant</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </header>
  )
}
