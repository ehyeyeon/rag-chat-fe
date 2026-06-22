interface Props {
  sources: string[];
}

export default function SourceList({ sources }: Props) {
  return (
    <div className="mt-4 border-t pt-3">
      <p className="mb-2 text-sm font-semibold text-gray-500">참고 문서</p>

      <ul className="space-y-1">
        {sources.map((source) => (
          <li key={source} className="text-sm text-blue-600">
            📄 {source}
          </li>
        ))}
      </ul>
    </div>
  );
}
