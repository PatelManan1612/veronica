import Link from "next/link";
import { notFound } from "next/navigation";
import { updates } from "../../../web/content";
import { pageMetadata } from "../../../web/site";
import { PageIntro } from "../../../web/components/page-intro";
import { Icon } from "../../../web/components/icon";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const update = updates.find(item => item.slug === slug);
  if (!update) notFound();
  return pageMetadata("/updates/" + update.slug, update.title, update.summary);
}

export function generateStaticParams() {
  return updates.map(update => ({ slug: update.slug }));
}

export default async function UpdatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const update = updates.find(item => item.slug === slug);
  if (!update) notFound();
  return (
    <article className="shell inner-page article">
      <Link className="text-link" href="/updates"><Icon name="arrow-left"/> All updates</Link>
      <PageIntro model="article" eyebrow={update.version ? update.label + " / " + update.version : update.label} title={update.title} showHologram={false}>{update.summary}</PageIntro>
      <div className="article-body">{update.sections.map(section => <p key={section}>{section}</p>)}</div>
      <Link className="button primary" href="/connect"><Icon name="connect"/> Connect to VERONICA <Icon name="arrow-right"/></Link>
    </article>
  );
}

