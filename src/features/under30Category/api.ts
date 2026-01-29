import { fetchJson } from '../../api/http';
import { FORBES_URLS } from '../../api/forbesUrls';
import {
  Under30ArticleCard,
  Under30CategoryPageModel,
  Under30PersonCard,
  Under30ProfileCard,
  Under30VideoCard,
} from './model';

type PersonListApiResponse = {
  personList?: {
    personsLists?: Array<{
      position?: number;
      age?: number;
      uri?: string;
      title?: string;
      squareImage?: string;
      organization?: unknown;
      person?: {
        name?: string;
        uri?: string;
        squareImage?: string;
      };
      members?: Array<{
        name?: string;
        age?: number;
        uri?: string;
        squareImage?: string;
      }>;
    }>;
    count?: number;
  };
};

type CategoryPagePayloadResponse = {
  introBlock?: Array<{
    title?: string;
    subtitle?: string;
    HeroImage?: string;
    HeroImageCaption?: string;
  }>;
  featuredHonorees?: Array<{ uri?: string; squareImage?: string }>;
  videoCollection?: Array<{
    Connatix?: string;
    byline?: string;
    description?: string;
    headline?: string;
    photoUrl?: string;
    url?: string;
  }>;
  allstars?: Array<{
    name?: string;
    byline?: string;
    subheader?: string;
    bio?: string;
    uri?: string;
    photoUrl?: string;
  }>;
  judges?: Array<{
    name?: string;
    byline?: string;
    subheader?: string;
    bio?: string;
    uri?: string;
    photoUrl?: string;
  }>;
  featuredArticles?: Array<{
    headline?: string;
    author?: string;
    photoUrl?: string;
    url?: string;
  }>;
  credits?: Array<{ creditsLabel?: string; credits?: string }>;
};

function asNonEmptyString(v: unknown): string | undefined {
  return typeof v === 'string' && v.trim() ? v : undefined;
}

function toProfileHref(uri?: string): string | undefined {
  const u = asNonEmptyString(uri);
  if (!u) return undefined;
  return `https://www.forbes.com/profile/${encodeURIComponent(u)}/`;
}

function mapPeople(api: PersonListApiResponse): Under30PersonCard[] {
  const list = api.personList?.personsLists ?? [];

  return list
    .filter((p) => typeof p.position === 'number' && p.position > 0)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map((p) => {
      const members = Array.isArray(p.members) ? p.members : [];
      const visibleMembers = members.slice(0, 2);
      const memberAges = visibleMembers
        .map((m) => m.age)
        .filter((a): a is number => typeof a === 'number');
      const ageText =
        memberAges.length > 0
          ? memberAges.join(', ')
          : typeof p.age === 'number'
            ? String(p.age)
            : undefined;

      const personName = asNonEmptyString(p.person?.name);
      const mainName = members.length > 0 ? asNonEmptyString(members[0]?.name) : personName;
      const secondName = members.length > 1 ? asNonEmptyString(members[1]?.name) : undefined;
      const remaining = members.length > 2 ? members.length - 2 : 0;

      const primaryName =
        members.length > 1
          ? `${mainName ?? '—'}, ${secondName ?? '—'}${remaining ? ` +${remaining}` : ''}`
          : (mainName ?? '—');

      const org =
        asNonEmptyString(p.organization) ||
        asNonEmptyString((p.organization as { name?: unknown } | undefined)?.name);

      const imageUrl = asNonEmptyString(p.person?.squareImage) || asNonEmptyString(p.squareImage);
      const href = toProfileHref(p.person?.uri || p.uri);

      return {
        key: `${p.position}-${p.person?.uri ?? p.uri ?? 'item'}`,
        position: p.position ?? 0,
        ageText,
        href,
        imageUrl,
        primaryName,
        secondaryName: org,
        organization: org,
        role: asNonEmptyString(p.title),
      };
    });
}

function mapProfiles(
  items: CategoryPagePayloadResponse['allstars'] | CategoryPagePayloadResponse['judges'],
  baseHref = 'https://www.forbes.com/profile/',
): Under30ProfileCard[] {
  return (items ?? []).map((p, i) => {
    const uri = asNonEmptyString(p.uri);
    const href = uri ? `${baseHref}${encodeURIComponent(uri)}/` : undefined;
    return {
      key: uri ?? `${asNonEmptyString(p.name) ?? 'profile'}-${i}`,
      name: asNonEmptyString(p.name) ?? '—',
      byline: asNonEmptyString(p.byline),
      subheader: asNonEmptyString(p.subheader),
      bio: asNonEmptyString(p.bio),
      imageUrl: asNonEmptyString(p.photoUrl),
      href,
    };
  });
}

function mapArticles(items: CategoryPagePayloadResponse['featuredArticles']): Under30ArticleCard[] {
  return (items ?? [])
    .map((a, i) => ({
      key: asNonEmptyString(a.url) ?? `${asNonEmptyString(a.headline) ?? 'article'}-${i}`,
      headline: asNonEmptyString(a.headline) ?? '—',
      author: asNonEmptyString(a.author),
      imageUrl: asNonEmptyString(a.photoUrl),
      href: asNonEmptyString(a.url) ?? '#',
    }))
    .filter((a) => a.href !== '#');
}

function mapVideos(items: CategoryPagePayloadResponse['videoCollection']): Under30VideoCard[] {
  return (items ?? [])
    .map((v, i) => ({
      key: asNonEmptyString(v.url) ?? `${asNonEmptyString(v.headline) ?? 'video'}-${i}`,
      headline: asNonEmptyString(v.headline) ?? '—',
      byline: asNonEmptyString(v.byline),
      imageUrl: asNonEmptyString(v.photoUrl),
      href: asNonEmptyString(v.url) ?? '#',
      connatix: asNonEmptyString(v.Connatix),
    }))
    .filter((v) => v.href !== '#');
}

export async function loadUnder30CategoryPage(
  signal: AbortSignal,
): Promise<Under30CategoryPageModel> {
  const [peopleApi, payloadApi] = await Promise.all([
    fetchJson<PersonListApiResponse>(FORBES_URLS.under30AiPeople, { signal }),
    fetchJson<CategoryPagePayloadResponse>(FORBES_URLS.under30AiPayload, { signal }),
  ]);

  const intro = payloadApi.introBlock?.[0];
  const hero = {
    title: asNonEmptyString(intro?.title) ?? 'AI',
    subtitle: asNonEmptyString(intro?.subtitle) ?? 'Automating the way we live, work and create',
    imageUrl: asNonEmptyString(intro?.HeroImage) ?? '',
    imageCaption: asNonEmptyString(intro?.HeroImageCaption),
  };

  return {
    hero,
    featuredHonoreeUris: (payloadApi.featuredHonorees ?? [])
      .map((x) => asNonEmptyString(x.uri))
      .filter((x): x is string => Boolean(x)),
    people: mapPeople(peopleApi),
    allstars: mapProfiles(payloadApi.allstars),
    judges: mapProfiles(payloadApi.judges),
    featuredArticles: mapArticles(payloadApi.featuredArticles),
    videoCollection: mapVideos(payloadApi.videoCollection),
    credits: (payloadApi.credits ?? []).map((c) => ({
      label: asNonEmptyString(c.creditsLabel) ?? 'Credits',
      credits: asNonEmptyString(c.credits) ?? '',
    })),
  };
}
