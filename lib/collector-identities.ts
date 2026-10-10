import { clerkClient } from '@clerk/nextjs/server';

type CollectorRecord = {
  enteredByUserId?: string;
  enteredByEmail?: string | null;
};

export async function withCollectorIdentities<T extends CollectorRecord>(records: T[]) {
  const collectorIds = [...new Set(records.map((record) => record.enteredByUserId).filter((id): id is string => Boolean(id)))];
  const collectors = new Map<string, { name: string | null; email: string | null }>();

  if (collectorIds.length > 0) {
    try {
      const client = await clerkClient();
      for (let start = 0; start < collectorIds.length; start += 100) {
        const result = await client.users.getUserList({ userId: collectorIds.slice(start, start + 100), limit: 100 });
        for (const collector of result.data) {
          collectors.set(collector.id, {
            name: [collector.firstName, collector.lastName].filter(Boolean).join(' ') || collector.username || null,
            email: collector.primaryEmailAddress?.emailAddress ?? null,
          });
        }
      }
    } catch (error) {
      console.error('Unable to load collector identities from Clerk:', error);
    }
  }

  return records.map((record) => ({
    ...record,
    collectorName: record.enteredByUserId ? collectors.get(record.enteredByUserId)?.name ?? null : null,
    collectorEmail: record.enteredByUserId ? collectors.get(record.enteredByUserId)?.email ?? record.enteredByEmail ?? null : record.enteredByEmail ?? null,
  }));
}
