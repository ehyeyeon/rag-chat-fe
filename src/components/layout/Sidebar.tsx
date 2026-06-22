import UploadButton from "../document/UploadButton";
import DocumentList from "../document/DocumentList";

export default function Sidebar() {
  return (
    <aside className="w-80 border-r bg-white p-4 flex flex-col gap-6">
      <UploadButton />
      <DocumentList />
    </aside>
  );
}
