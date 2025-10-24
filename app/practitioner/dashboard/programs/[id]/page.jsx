export default function ProgramDetailPage({ params }) {
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold">Program Detail</h2>
      <p className="text-sm text-gray-600">ID: {params.id}</p>
      <p className="text-sm text-gray-600">Content coming in Week 8.</p>
    </div>
  );
}
