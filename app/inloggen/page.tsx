import { toegangIngesteld } from "@/lib/toegang";

export const dynamic = "force-dynamic";

export default async function InloggenPage({
  searchParams,
}: {
  searchParams: Promise<{ fout?: string }>;
}) {
  const { fout } = await searchParams;
  const ingesteld = toegangIngesteld();

  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <form
        method="post"
        action="/api/inloggen"
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
      >
        <h1 className="mb-1 text-xl font-semibold">Huishoudtaken</h1>
        <p className="mb-4 text-sm text-slate-600">Vul de gezinscode in.</p>

        {!ingesteld ? (
          <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            Er is nog geen gezinscode ingesteld (APP_TOEGANGSCODE).
          </p>
        ) : (
          <>
            <input
              type="password"
              name="code"
              autoComplete="current-password"
              autoFocus
              required
              className="mb-3 w-full rounded-lg border border-slate-300 px-3 py-2"
              aria-label="Gezinscode"
            />
            {fout && (
              <p className="mb-3 text-sm text-red-600">Die code klopt niet.</p>
            )}
            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 px-3 py-2 font-medium text-white hover:bg-indigo-700"
            >
              Inloggen
            </button>
          </>
        )}
      </form>
    </main>
  );
}
