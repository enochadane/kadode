"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Heading from "@tiptap/extension-heading";
import Toolbar from "@/components/form/Toolbar";

interface TiptapProps {
  message: string;
  onChange: (richText: string) => void;
}

const Tiptap = ({ message, onChange }: TiptapProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure(),
      Heading.configure({
        HTMLAttributes: {
          class: "text-2xl font-bold",
        },
        levels: [2],
      }),
    ],
    content: message,
    editorProps: {
      attributes: {
        class:
          "border rounded-lg min-h-[150px] ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      },
    },
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  return (
    <div className="flex flex-col justify-stretch min-h-[250px]">
      <EditorContent editor={editor} />
      <Toolbar editor={editor} />
    </div>
  );
};

export default Tiptap;
