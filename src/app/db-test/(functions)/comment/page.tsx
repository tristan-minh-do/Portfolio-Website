import { Suspense } from 'react';
import { connection } from 'next/server';
import { revalidatePath } from 'next/cache';
import { sql } from '@/src/lib/db';

async function createComment(formData: FormData) {
  'use server';
  const comment = String(formData.get('comment'));
  await sql`CREATE TABLE IF NOT EXISTS comments (id SERIAL PRIMARY KEY, comment TEXT)`;
  await sql`INSERT INTO comments (comment) VALUES (${comment})`;
  revalidatePath('/comments');
}

async function Comments() {
  await connection();
  await sql`CREATE TABLE IF NOT EXISTS comments (id SERIAL PRIMARY KEY, comment TEXT)`;
  const rows = await sql`SELECT id, comment FROM comments ORDER BY id`;
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>{row.comment}</li>
      ))}
    </ul>
  );
}

export default function CommentsPage() {
  return (
    <div>
      <h2>Server Action Example</h2>
      <form action={createComment}>
        <input type="text" name="comment" placeholder="Add a comment" />
        <button type="submit">Submit</button>
      </form>
      <Suspense fallback={<p>Loading...</p>}>
        <Comments />
      </Suspense>
    </div>
  );
}