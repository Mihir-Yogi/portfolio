import { cacheLife } from "next/cache";
import { getSettings } from "@/lib/data";

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export async function SiteFooter() {
  const s = await getSettings();
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <Year /> {s.name}. {s.location && <span>Based in {s.location}.</span>}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {s.socials.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener" className="hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="hover:text-ink">
              Back to top ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
