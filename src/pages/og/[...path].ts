import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import satori from "satori";
import sharp from "sharp";
import { STATIC_OG_CARDS, type OgCard } from "../../lib/og";
import { formatDate, formatWorkYears } from "../../lib/helpers";
import { SITE } from "../../site-config";

export const prerender = true;

const WIDTH = 1200;
const HEIGHT = 630;

const COLORS = {
  background: "#111111",
  grid: "#1d1d1d",
  primary: "#e63946",
  text: "#f5f5f5",
  muted: "#9a9a9a",
};

export const getStaticPaths = (async () => {
  const cards: [string, OgCard][] = Object.entries(STATIC_OG_CARDS);

  for (const post of await getCollection("blog")) {
    cards.push([
      `/blog/${post.id}`,
      {
        eyebrow: `blog · ${formatDate(post.data.pubDate)}`,
        title: post.data.title,
      },
    ]);
  }

  if (SITE.works.detailPages) {
    for (const work of await getCollection("works")) {
      cards.push([
        `/works/${work.id}`,
        {
          eyebrow: ["works", formatWorkYears(work.data)]
            .filter(Boolean)
            .join(" · "),
          title: work.data.title,
        },
      ]);
    }
  }

  return [
    { params: { path: "index.png" }, props: { hero: true } },
    ...cards.map(([path, card]) => ({
      params: { path: `${path.slice(1)}.png` },
      props: card,
    })),
  ];
}) satisfies GetStaticPaths;

type OgElement = { type: string; props: Record<string, unknown> };

const element = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  attributes: Record<string, unknown> = {},
): OgElement => ({ type, props: { style, children, ...attributes } });

let font: Promise<Buffer> | undefined;

function loadFont() {
  font ??= readFile(
    resolve(process.cwd(), "src/assets/og/DepartureMono-Regular.otf"),
  );
  return font;
}

function titleSize(title: string) {
  if (title.length <= 18) return 80;
  if (title.length <= 32) return 64;
  return 52;
}

const GRID = `linear-gradient(to right, ${COLORS.grid} 2px, transparent 2px), linear-gradient(to bottom, ${COLORS.grid} 2px, transparent 2px)`;

function frame(children: OgElement[]) {
  return element(
    "div",
    {
      width: WIDTH,
      height: HEIGHT,
      display: "flex",
      position: "relative",
      backgroundColor: COLORS.background,
      backgroundImage: GRID,
      backgroundSize: "75px 75px",
      fontFamily: "Departure Mono",
      color: COLORS.text,
    },
    children,
  );
}

function eyebrowRow(text: string, fontSize = 28) {
  return element(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: 16,
      fontSize,
      color: COLORS.primary,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    },
    [
      element("div", {
        width: 16,
        height: 16,
        backgroundColor: COLORS.primary,
      }),
      text,
    ],
  );
}

function pageCard({ eyebrow, title }: OgCard) {
  return frame([
    element(
      "div",
      {
        position: "absolute",
        right: 72,
        bottom: 64,
        fontSize: 164,
        lineHeight: 1,
        color: COLORS.primary,
      },
      SITE.author.initials,
    ),
    element(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: 640,
        height: HEIGHT - 72 - 64,
        padding: "72px 0 64px 72px",
      },
      [
        element("div", { display: "flex", flexDirection: "column", gap: 28 }, [
          eyebrowRow(eyebrow),
          element(
            "div",
            {
              display: "flex",
              fontSize: titleSize(title),
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            },
            title,
          ),
        ]),
        element("div", { display: "flex", flexDirection: "column", gap: 8 }, [
          element(
            "div",
            { display: "flex", fontSize: 30 },
            SITE.author.fullName,
          ),
        ]),
      ],
    ),
  ]);
}

function heroCard() {
  return frame([
    element(
      "div",
      {
        position: "absolute",
        top: 110,
        left: 0,
        width: WIDTH,
        display: "flex",
        justifyContent: "center",
        fontSize: 250,
        lineHeight: 1,
        color: COLORS.primary,
      },
      SITE.author.initials,
    ),
    element(
      "div",
      {
        position: "absolute",
        top: 48,
        left: 56,
        right: 56,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      },
      [
        eyebrowRow(SITE.author.jobTitle, 22),
        element(
          "div",
          { display: "flex", fontSize: 22, color: COLORS.muted },
          SITE.author.focus,
        ),
      ],
    ),
    element(
      "div",
      {
        position: "absolute",
        left: 0,
        bottom: 52,
        width: WIDTH,
        display: "flex",
        justifyContent: "center",
        fontSize: 84,
        letterSpacing: "-0.03em",
      },
      SITE.author.fullName,
    ),
  ]);
}

export const GET: APIRoute = async ({ props }) => {
  const card = props as OgCard | { hero: true };
  const data = await loadFont();
  const tree = "hero" in card ? heroCard() : pageCard(card);

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts: [{ name: "Departure Mono", data, weight: 400, style: "normal" }],
  });

  const png = await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
