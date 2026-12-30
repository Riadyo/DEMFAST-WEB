
"use client";

import { useState } from "react";
import { Puck, type Data } from "@puckeditor/core";
import "@puckeditor/core/puck.css";

import { aboutData, initialData } from "@/lib/puck/config";
import { formulesData } from "@/lib/puck/formules";
import { contactData, puckConfig } from "@/lib/puck/contact";

type PageId = "accueil" | "a-propos" | "formules" | "contact";

const pages: {
  id: PageId;
  label: string;
  path: string;
}[] = [
  { id: "accueil", label: "Accueil", path: "/" },
  { id: "a-propos", label: "À propos", path: "/a-propos" },
  { id: "formules", label: "Formules", path: "/formules" },
  { id: "contact", label: "Contact", path: "/contact" },
];

function createEmptyPage(): Data {
  return {
    root: {},
    content: [],
  };
}

export default function EditorClient() {
  const [currentPage, setCurrentPage] = useState<PageId>("accueil");

  const [pageData, setPageData] = useState<Record<PageId, Data>>({
    accueil: initialData as Data,
    "a-propos": aboutData as Data,
    formules: formulesData,
    contact: contactData,
  });

  const activePage = pages.find((page) => page.id === currentPage)!;

  function updatePageData(data: Data) {
    setPageData((previous) => ({
      ...previous,
      [currentPage]: data,
    }));
  }

  function publishPrototype(data: Data) {
    updatePageData(data);

    console.info(
      `Données de la page "${activePage.label}" — prototype local uniquement :`,
      data
    );
  }

  return (
    <div
      style={{
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#fff",
      }}
    >
      <header
        style={{
          minHeight: "64px",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "10px 24px",
          borderBottom: "1px solid #d9dce5",
          background: "#fff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div>
          <strong style={{ color: "#2a3890", fontSize: "17px" }}>
            DEMFAST CMS
          </strong>
          <div style={{ color: "#69708a", fontSize: "12px" }}>
            Gestion du site
          </div>
        </div>

        <label
          htmlFor="cms-page-selector"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontWeight: 600,
            fontSize: "14px",
          }}
        >
          Page à modifier

          <select
            id="cms-page-selector"
            value={currentPage}
            onChange={(event) =>
              setCurrentPage(event.target.value as PageId)
            }
            style={{
              minWidth: "180px",
              padding: "9px 12px",
              border: "1px solid #b9bfd2",
              borderRadius: "5px",
              background: "#fff",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            {pages.map((page) => (
              <option key={page.id} value={page.id}>
                {page.label}
              </option>
            ))}
          </select>
        </label>
      </header>

      <main style={{ flex: 1, minHeight: 0 }}>
        <Puck
          key={currentPage}
          config={puckConfig}
          data={pageData[currentPage]}
          headerTitle={`DEMFAST CMS — ${activePage.label}`}
          headerPath={activePage.path}
          height="calc(100dvh - 64px)"
          dictionary={{
            "header-publish": "Tester l'enregistrement",
          }}
          onChange={updatePageData}
          onPublish={publishPrototype}
        />
      </main>
    </div>
  );
}
