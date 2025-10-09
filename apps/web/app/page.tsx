import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">Agentic App Builder</h1>
      <p className="mt-2 text-gray-600">Hydrated Prompt & Framework starter</p>
      <div className="mt-6 flex gap-4">
        <Link href="/health" className="text-blue-600 underline">Health</Link>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-blue-600 underline">Docs</a>
      </div>
    </main>
  );
}
