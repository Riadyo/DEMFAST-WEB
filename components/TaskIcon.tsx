import type { TaskId } from "@/lib/content";

const paths: Record<TaskId, string> = {
  // cartons à plat
  materiel: "m12 3 9 4.5-9 4.5-9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5",
  // fauteuil
  mobilier:
    "M6 11V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M4 11a2 2 0 0 1 2 2v2h12v-2a2 2 0 1 1 4 0v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2ZM6 18v2M18 18v2",
  // carton fermé
  "non-fragile": "m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3ZM3.5 7.5 12 12l8.5-4.5M12 12v9M7.7 5.3l8.6 4.5",
  // verre
  fragile: "M7 3h10l.6 5.5a5.6 5.6 0 0 1-11.2 0L7 3ZM12 14v7M8 21h8M6.6 8h10.8",
  // camion
  transport:
    "M2 6h12v11H9.5M4.5 17H2V6M14 9.5h4l4 4V17h-2.5M14.5 17H14M9.5 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM19.5 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
};

export default function TaskIcon({ id }: { id: TaskId }) {
  return (
    <svg
      className="task__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[id]} />
    </svg>
  );
}
