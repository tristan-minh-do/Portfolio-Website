import { Suspense } from 'react';
import { connection } from 'next/server';
import { sql } from '@/src/lib/db';

async function DbVersion() {
  await connection();
  const rows = await sql`SELECT version()`;
  const configurationPath = await sql`SHOW search_path`;
  return (
    <div>
      <p>PostgreSQL Version: {rows[0].version}</p>
      <p>{JSON.stringify(configurationPath)}</p>
    </div>
  )
}

export default function Home() {
  return (
    <main>
      <h1>Next.js + Neon</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <DbVersion />
      </Suspense>
    </main>
  );
}