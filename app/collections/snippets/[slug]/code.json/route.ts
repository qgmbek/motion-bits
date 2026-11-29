import { codeToHtml } from "shiki";
import {
  ANIMATION_SLUGS,
  getAnimationSnippet,
  type AnimationSlug,
} from "../../../../animations/snippets";
import { ANIMATION_USAGE } from "../../../../animations/usage";

// Next exports one JSON file per animation; no handler runs on the static host.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ANIMATION_SLUGS.map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const animation = getAnimationSnippet(slug);
  if (!animation) {
    return new Response(null, { status: 404 });
  }

  const usage = ANIMATION_USAGE[slug as AnimationSlug];
  const [code, css, usageHtml] = await Promise.all([
    codeToHtml(animation.code, { lang: "tsx", theme: "aurora-x" }),
    animation.css
      ? codeToHtml(animation.css, { lang: "css", theme: "aurora-x" })
      : null,
    codeToHtml(usage.code, { lang: "tsx", theme: "aurora-x" }),
  ]);

  return Response.json({ code, css, usage: usageHtml });
}
