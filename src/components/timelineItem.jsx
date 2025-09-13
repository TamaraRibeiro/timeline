import { TiCalendarOutline } from "react-icons/ti";
import { FiEdit } from "react-icons/fi";
import { useState, useRef, useEffect } from "react";

import {
  MdOutlineCheckBoxOutlineBlank,
  MdOutlineCheckBox,
} from "react-icons/md";
export default function TimelineItem({ item, setItems }) {
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef(null);
  function toggleDone(id) {
    setItems((prevItems) =>
      prevItems.map((i) => (i.id === id ? { ...i, done: !i.done } : i))
    );
  }

  function updateName(name, id) {
    setItems((prevItems) =>
      prevItems.map((i) => (i.id === id ? { ...i, name: name } : i))
    );
    console.log(name);
  }

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  return (
    <div
      className={`border border-zinc-200 w-full rounded-lg py-1 px-2 gap-3  hover:shadow-sm cursor-pointer transition ease-in-out duration-300 ${
        isEditing
          ? "hover:-translate-y-0.5 hover:translate-x-0.5 hover:bg-zinc-200:"
          : "hover:-translate-y-0.5 hover:translate-x-0.5 hover:bg-zinc-200/60"
      }`}
    >
      <div className="flex items-start gap-1.5 py-1">
        {item.done ? (
          <MdOutlineCheckBox
            className="size-5 mt-1"
            onClick={() => toggleDone(item.id)}
          />
        ) : (
          <MdOutlineCheckBoxOutlineBlank
            className="size-5 mt-1"
            onClick={() => toggleDone(item.id)}
          />
        )}

        <div className="flex flex-col items-start gap-1 w-full">
          <div className="flex items-center justify-between w-full">
            {isEditing ? (
              <input
                ref={inputRef}
                value={item.name}
                className="text-xs lg:text-base border-b border-transparent mb-1 px-1 focus:outline-none focus:border-teal-300 w-full"
                type="text"
                onChange={(e) => updateName(e.target.value, item.id)}
                onBlur={() => setIsEditing(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setIsEditing(false);
                  }
                  if (e.key === "Escape") {
                    setIsEditing(false); 
                  }
                }}
              />
            ) : (
              <h3
                className={`text-sm lg:text-lg text-left ml-0.5 lg:ml-0 border border-transparent ${
                  item.done ? "line-through text-zinc-600" : ""
                }`}
              >
                {item.name}
              </h3>
            )}

            <FiEdit
              className={`size-3 lg:size-4 hover:scale-110 hover:rotate-15 transition ease-in-out duration-300 ${
                item.done ? "text-zinc-600" : ""
              }`}
              onClick={() => {
                if (!item.done) {
                  setIsEditing(true);
                }
              }}
            />
          </div>
          <div
            className={`flex gap-1.5 items-center w-full lg:justify-end ${
              item.done ? "text-zinc-600" : ""
            }`}
          >
            <TiCalendarOutline />
            <p className="text-xs lg:text-sm ">
              {item.start} to {item.end}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
