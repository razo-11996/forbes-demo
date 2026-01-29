export type Under30Hero = {
  title: string;
  subtitle: string;
  imageUrl: string;
  imageCaption?: string;
};

export type Under30PersonCard = {
  key: string;
  position: number;
  ageText?: string;
  href?: string;
  imageUrl?: string;
  primaryName: string;
  secondaryName?: string;
  organization?: string;
  role?: string;
};

export type Under30ProfileCard = {
  key: string;
  name: string;
  byline?: string;
  subheader?: string;
  bio?: string;
  imageUrl?: string;
  href?: string;
};

export type Under30ArticleCard = {
  key: string;
  headline: string;
  author?: string;
  imageUrl?: string;
  href: string;
};

export type Under30VideoCard = {
  key: string;
  headline: string;
  byline?: string;
  imageUrl?: string;
  href: string;
  connatix?: string;
};

export type Under30Credits = Array<{ label: string; credits: string }>;

export type Under30CategoryPageModel = {
  hero: Under30Hero;
  featuredHonoreeUris: string[];
  people: Under30PersonCard[];
  allstars: Under30ProfileCard[];
  judges: Under30ProfileCard[];
  featuredArticles: Under30ArticleCard[];
  videoCollection: Under30VideoCard[];
  credits: Under30Credits;
};
