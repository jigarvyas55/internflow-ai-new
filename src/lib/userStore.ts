import { getDb } from '@/lib/mongodb';

export async function findUserByEmail(email: string) {
  const db = await getDb();
  return await db.collection('users').findOne({ email: email.toLowerCase() });
}

export async function createUser(user: Record<string, unknown>) {
  const db = await getDb();
  await db.collection('users').insertOne(user);
}

export async function updateUserByEmail(email: string, updated: Record<string, unknown>) {
  const db = await getDb();
  const result = await db
    .collection('users')
    .findOneAndUpdate(
      { email: email.toLowerCase() },
      { $set: updated },
      { returnDocument: 'after' }
    );
  return result.value;
}
