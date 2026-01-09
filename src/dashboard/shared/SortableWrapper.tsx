import React, { ReactNode } from "react";
import { useSortable } from "@dnd-kit/sortable";

interface SortableWrapperProps {
  id: string;
  disabled?: boolean;
  children: (args: {
    dragHandleProps: any;
    isDragging: boolean;
  }) => ReactNode;
}

export const SortableWrapper: React.FC<SortableWrapperProps> = ({ id, disabled = false, children }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    disabled,
  });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    transition,
    zIndex: isDragging ? 999 : "auto",
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      {children({ 
        dragHandleProps: { ...attributes, ...listeners }, 
        isDragging 
      })}
    </div>
  );
};