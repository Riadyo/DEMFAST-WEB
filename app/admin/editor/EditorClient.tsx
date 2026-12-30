
"use client";

import { Puck } from "@puckeditor/core";
import "@puckeditor/core/puck.css";

import { initialData, puckConfig } from "@/lib/puck/config";

export default function EditorClient() {
  return (
    <Puck
      config={puckConfig}
      data={initialData}
      headerTitle="DEMFAST CMS — Prototype"
      onPublish={(data) => {
        console.info("Prototype data — not published:", data);
      }}
    />
  );
}
