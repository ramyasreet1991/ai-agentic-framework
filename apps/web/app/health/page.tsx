export default function HealthPage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-xl font-semibold">Health</h1>
      <pre className="mt-4 rounded bg-gray-100 p-4 text-sm">{JSON.stringify({ status: 'ok' }, null, 2)}</pre>
    </main>
  );
}
