import { Router } from "express";
import { db } from "@workspace/db";
import { animeTable, episodeTable } from "@workspace/db";
import { eq, ilike, arrayContains, and, desc, sql } from "drizzle-orm";

const router = Router();

// List anime with optional filters
router.get("/anime", async (req, res) => {
  try {
    const { genre, status, search, limit = "20", offset = "0" } = req.query as Record<string, string>;
    const conditions = [];

    if (genre) conditions.push(arrayContains(animeTable.genre, [genre]));
    if (status) conditions.push(eq(animeTable.status, status as "ongoing" | "completed" | "upcoming"));
    if (search) conditions.push(ilike(animeTable.title, `%${search}%`));

    const rows = await db
      .select()
      .from(animeTable)
      .where(conditions.length ? and(...conditions) : undefined)
      .orderBy(desc(animeTable.viewCount))
      .limit(parseInt(limit))
      .offset(parseInt(offset));

    res.json(rows.map(toAnimeResponse));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get single anime
router.get("/anime/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [row] = await db.select().from(animeTable).where(eq(animeTable.id, id));
    if (!row) return res.status(404).json({ error: "Anime not found" });
    res.json(toAnimeResponse(row));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// List episodes for an anime
router.get("/anime/:id/episodes", async (req, res) => {
  try {
    const animeId = parseInt(req.params.id);
    const [anime] = await db.select().from(animeTable).where(eq(animeTable.id, animeId));
    const episodes = await db
      .select()
      .from(episodeTable)
      .where(eq(episodeTable.animeId, animeId))
      .orderBy(episodeTable.episodeNumber);

    res.json(episodes.map((ep) => toEpisodeResponse(ep, anime?.title ?? "", anime?.coverImage ?? null)));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get single episode
router.get("/episodes/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [ep] = await db.select().from(episodeTable).where(eq(episodeTable.id, id));
    if (!ep) return res.status(404).json({ error: "Episode not found" });
    const [anime] = await db.select().from(animeTable).where(eq(animeTable.id, ep.animeId));
    res.json(toEpisodeResponse(ep, anime?.title ?? "", anime?.coverImage ?? null));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

function toAnimeResponse(row: typeof animeTable.$inferSelect) {
  return {
    id: row.id,
    title: row.title,
    japaneseTitle: row.japaneseTitle,
    description: row.description,
    coverImage: row.coverImage,
    bannerImage: row.bannerImage,
    trailerUrl: row.trailerUrl,
    genre: row.genre ?? [],
    status: row.status,
    rating: row.rating,
    totalEpisodes: row.totalEpisodes,
    releaseYear: row.releaseYear,
    studio: row.studio,
    type: row.type,
    viewCount: row.viewCount,
    isTrending: row.isTrending,
    isFeatured: row.isFeatured,
  };
}

function toEpisodeResponse(
  ep: typeof episodeTable.$inferSelect,
  animeTitle: string,
  animeCover: string | null
) {
  return {
    id: ep.id,
    animeId: ep.animeId,
    animeTitle,
    animeCover,
    title: ep.title,
    episodeNumber: ep.episodeNumber,
    duration: ep.duration,
    description: ep.description,
    thumbnailUrl: ep.thumbnailUrl,
    streamUrl: ep.streamUrl,
    releaseDate: ep.releaseDate,
    viewCount: ep.viewCount,
    type: ep.type,
  };
}

export default router;
