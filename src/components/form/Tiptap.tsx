"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Heading from "@tiptap/extension-heading";
import Underline from "@tiptap/extension-underline";
import BlockQuote from "@tiptap/extension-blockquote";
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
      Underline.configure(),
      BlockQuote.configure({
        HTMLAttributes: {
          class: "ml-4",
        },
      }),
    ],
    content: message,
    editorProps: {
      attributes: {
        class: "border rounded-lg min-h-[150px] focus:outline-none p-2",
      },
    },
    onUpdate({ editor }) {
      onChange(editor.getHTML());
      console.log(editor.getHTML());
    },
  });

  return (
    <div className="flex flex-col justify-stretch">
      <EditorContent editor={editor} />
      <Toolbar editor={editor} />
    </div>
  );
};

export default Tiptap;
