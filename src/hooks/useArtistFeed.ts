import { useNostr } from '@nostrify/react';
import { useQuery } from '@tanstack/react-query';
import type { NostrEvent } from '@nostrify/nostrify';

/**
 * Fetches the latest notes (kind 1) from a given Nostr pubkey.
 * Used to display the artist's Nostr feed on the portfolio website.
 */
export function useArtistFeed(pubkey: string | undefined, limit = 6) {
  const { nostr } = useNostr();

  return useQuery({
    queryKey: ['artist-feed', pubkey, limit],
    queryFn: async (): Promise<NostrEvent[]> => {
      if (!pubkey) return [];
      const events = await nostr.query([
        {
          kinds: [1],
          authors: [pubkey],
          limit,
        },
      ]);
      // Sort by newest first
      return [...events].sort((a, b) => b.created_at - a.created_at);
    },
    enabled: !!pubkey,
    staleTime: 60_000,
  });
}
