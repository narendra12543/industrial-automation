"use server";

import { prisma } from "@/lib/prisma";
import {
  resolveProductSearch,
  type ResolvedSearchResult,
} from "@/lib/seo/search-matcher";

export async function resolveCatalogSearch(
  query: string
): Promise<ResolvedSearchResult> {
  return resolveProductSearch(query);
}

export async function searchProducts(
  query: string
) {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  // Legacy substring search preserved first
  const legacyMatches = await prisma.product.findMany({
    where: {
      isActive: true,

      OR: [
        {
          name: {
            contains: trimmed,
            mode: "insensitive",
          },
        },

        {
          description: {
            contains: trimmed,
            mode: "insensitive",
          },
        },

        {
          category: {
            name: {
              contains: trimmed,
              mode: "insensitive",
            },
          },
        },
      ],
    },

    include: {
      category: true,
    },

    take: 10,
  });

  // Additive semantic resolution (28 families, Q01-Q09, typos, locations)
  const resolved = resolveProductSearch(trimmed);
  const targetSlugs = [...resolved.exactSlugs, ...resolved.alternativeSlugs];
  if (targetSlugs.length === 0) {
    return legacyMatches;
  }

  const semanticMatches = await prisma.product.findMany({
    where: {
      isActive: true,
      slug: {
        in: targetSlugs,
      },
    },
    include: {
      category: true,
    },
  });

  const slugRank = new Map<string, number>();
  targetSlugs.forEach((s, idx) => slugRank.set(s, idx));
  semanticMatches.sort(
    (a, b) => (slugRank.get(a.slug) ?? 999) - (slugRank.get(b.slug) ?? 999)
  );

  // Rank exact/semantic matches BEFORE broad legacy substring matches; preserve legacy order within its group
  const seenIds = new Set<string>();
  const combined: typeof legacyMatches = [];

  for (const item of semanticMatches) {
    if (resolved.exactSlugs.includes(item.slug) && !seenIds.has(item.id)) {
      seenIds.add(item.id);
      combined.push(item);
    }
  }
  for (const item of legacyMatches) {
    if (!seenIds.has(item.id)) {
      seenIds.add(item.id);
      combined.push(item);
    }
  }
  for (const item of semanticMatches) {
    if (!seenIds.has(item.id)) {
      seenIds.add(item.id);
      combined.push(item);
    }
  }

  return combined.slice(0, 20);
}