import SiteNav from "./SiteNav";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro: string;
};

export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <header className="mx-auto max-w-6xl px-6 py-8 sm:px-8 lg:px-10">
      <SiteNav />
      <div className="max-w-3xl py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f7b4e]">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-5xl font-semibold leading-tight text-[#0e2419] sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 text-lg leading-8 text-[#496553] sm:text-xl sm:leading-9">
          {intro}
        </p>
      </div>
    </header>
  );
}
