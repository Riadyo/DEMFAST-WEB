
import { notFound } from "next/navigation";
import EditorClient from "./EditorClient";

export default function AdminEditorPage() {
  // Development-only prototype.
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return <EditorClient />;
}
