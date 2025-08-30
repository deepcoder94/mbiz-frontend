"use client";

import { useState } from "react";
import { Discount } from "@/types/invoice";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type Props = {
  discounts: Discount[];
  onChange: (updated: Discount[]) => void;
};

const discountTypes = [
  { label: "Percentage", value: "percentage" },
  { label: "Amount", value: "amount" },
];

function SortableDiscountItem({
  discount,
  index,
  onUpdate,
  onRemove,
}: {
  discount: Discount;
  index: number;
  onUpdate: (index: number, field: keyof Discount, value: string | number) => void;
  onRemove: (index: number) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: index.toString(),
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: isDragging ? "grabbing" : "grab",
    opacity: isDragging ? 0.7 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 rounded px-3 py-2 min-w-[200px] w-full"
    >
      <select
        className="text-sm p-1 rounded bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600"
        value={discount.type}
        onChange={(e) => onUpdate(index, "type", e.target.value)}
      >
        {discountTypes.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <input
        type="number"
        className="w-24 text-sm p-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
        value={discount.value}
        min={0}
        onChange={(e) => onUpdate(index, "value", e.target.value)}
      />

      <button
        onClick={() => onRemove(index)}
        className="text-red-600 hover:text-red-800 text-lg font-bold"
        title="Remove discount"
        type="button"
      >
        ×
      </button>
    </div>
  );
}

export default function DiscountEditorVertical({ discounts, onChange }: Props) {
  const [newDiscount, setNewDiscount] = useState<Discount>({
    type: "percentage",
    value: 0,
    id: crypto.randomUUID()
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = parseInt(active.id as string, 10);
      const newIndex = parseInt(over.id as string, 10);
      const newOrder = arrayMove(discounts, oldIndex, newIndex);
      onChange(newOrder);
    }
  };

  const updateDiscount = (index: number, field: keyof Discount, value: string | number) => {
    const updated = [...discounts];
    if (field === "type") {
      if (value !== "percentage" && value !== "amount") return; // safety check
      updated[index].type = value;
    } else if (field === "value") {
      updated[index].value = Number(value);
    }
    onChange(updated);
  };

  const removeDiscount = (index: number) => {
    const updated = discounts.filter((_, i) => i !== index);
    onChange(updated);
  };

  const addNewDiscount = () => {
    if (newDiscount.value <= 0) return; // simple validation
    onChange([...discounts, newDiscount]);
    setNewDiscount({ type: "percentage", value: 0,id:crypto.randomUUID() });
  };

  return (
    <div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={discounts.map((_, i) => i.toString())} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col space-y-3">
            {discounts.map((discount, index) => (
              <SortableDiscountItem
                key={index}
                discount={discount}
                index={index}
                onUpdate={updateDiscount}
                onRemove={removeDiscount}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Add new discount */}
      <div className="mt-4 flex items-center space-x-3">
        <select
          className="text-sm p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          value={newDiscount.type}
          onChange={(e) =>
            setNewDiscount((prev) => ({
              ...prev,
              type: e.target.value as Discount["type"],
            }))
          }
        >
          {discountTypes.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <input
          type="number"
          className="w-28 p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          placeholder="Value"
          min={0}
          value={newDiscount.value}
          onChange={(e) =>
            setNewDiscount((prev) => ({
              ...prev,
              value: Number(e.target.value),
            }))
          }
        />

        <button
          type="button"
          onClick={addNewDiscount}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
        >
          Add
        </button>
      </div>
    </div>
  );
}
