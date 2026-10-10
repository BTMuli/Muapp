export interface ShowcaseSection {
  /** 唯一的页面 ID，同时用于右侧导航和标题的无障碍关联。 */
  id: string;
  /** 右侧导航显示的名称。 */
  label: string;
  accent: string;
}

export interface ShowcaseCopy {
  /** 每项显示一行，无需在文案中写 HTML。 */
  title: string[];
  description: string;
  bullets: string[];
}

export interface ShowcaseImage {
  /** 相对于 public 的绝对路径，或完整图片 URL。 */
  src: string;
  label: string;
}

export interface ShowcaseLink {
  label: string;
  href: string;
  external?: boolean;
  primary?: boolean;
}

export interface ShowcaseBrand {
  name: string;
  tagline: string;
  logo: string;
  href: string;
  linkLabel: string;
}

export interface ShowcaseHeaderContent {
  navigationLabel: string;
  pauseLabel: string;
  resumeLabel: string;
  links: ShowcaseLink[];
  download: ShowcaseLink;
}

export interface ShowcaseIntro extends ShowcaseSection {
  eyebrow: string;
  title: string[];
  description: string[];
  actions: ShowcaseLink[];
  scrollLabel: string;
}

export interface FeatureBoardPage {
  kicker: string;
  title: string;
  detail: string;
  items: { icon?: string; label: string }[];
}

export interface ShowcaseOverview extends ShowcaseSection, ShowcaseCopy {
  en: string;
  boardLabel: string;
  boardNavigationLabel: string;
  boards: FeatureBoardPage[];
}

export interface ShowcaseFeature extends ShowcaseSection, ShowcaseCopy {
  en: string;
  layout?: "default" | "reverse" | "wide";
  images: ShowcaseImage[];
}

export interface ShowcaseOutro extends ShowcaseSection {
  eyebrow: string;
  title: string[];
  description: string;
  actions: ShowcaseLink[];
  documentNavigationLabel: string;
  documentLinks: ShowcaseLink[];
  fineprint: string;
  backToTopLabel: string;
}

export interface ShowcaseContent {
  brand: ShowcaseBrand;
  header: ShowcaseHeaderContent;
  intro: ShowcaseIntro;
  overview: ShowcaseOverview;
  features: ShowcaseFeature[];
  outro: ShowcaseOutro;
  scrollerLabel: string;
  navigationLabel: string;
  autoplayInterval: number;
}
