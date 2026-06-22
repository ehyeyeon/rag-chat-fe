import { Document } from "@/types/chat";

const documents: Document[] = [
  { id: "1", name: "API_가이드_v2.pdf" },
  { id: "2", name: "회원관리_매뉴얼.pdf" },
  { id: "3", name: "운영정책.pdf" },
];

export default function DocumentList() {
  return (
    <div>
      <h2 className="mb-3 font-semibold">📄 문서 목록</h2>

      <ul className="space-y-2">
        {documents.map((doc) => (
          <li
            key={doc.id}
            className="rounded border p-3 text-sm hover:bg-gray-50"
          >
            {doc.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
