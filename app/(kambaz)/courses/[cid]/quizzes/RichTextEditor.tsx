"use client";

import { useEffect, useRef } from "react";
import { FaBold, FaItalic, FaListUl, FaUnderline } from "react-icons/fa";

// Small WYSIWYG editor: a contentEditable box with formatting buttons.
// Used like a textarea: value is HTML, onChange receives HTML.
export default function RichTextEditor({
  id,
  value,
  onChange,
}: {
  id?: string;
  value: string;
  onChange: (html: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Only push outside changes into the box, so typing doesn't move the cursor.
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value;
    }
  }, [value]);

  const format = (command: string) => {
    ref.current?.focus();
    document.execCommand(command);
    onChange(ref.current?.innerHTML ?? "");
  };

  const buttons = [
    { command: "bold", icon: <FaBold />, label: "Bold" },
    { command: "italic", icon: <FaItalic />, label: "Italic" },
    { command: "underline", icon: <FaUnderline />, label: "Underline" },
    { command: "insertUnorderedList", icon: <FaListUl />, label: "Bulleted list" },
  ];

  return (
    <div className="rounded border border-neutral-300">
      <div className="flex gap-1 border-b border-neutral-300 bg-neutral-50 p-1">
        {buttons.map((b) => (
          <button
            key={b.command}
            type="button"
            title={b.label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => format(b.command)}
            className="rounded px-2 py-1 text-sm hover:bg-neutral-200"
          >
            {b.icon}
          </button>
        ))}
      </div>
      <div
        id={id}
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
        className="min-h-24 px-3 py-2 text-base outline-none [&_ul]:list-disc [&_ul]:pl-6"
      />
    </div>
  );
}
