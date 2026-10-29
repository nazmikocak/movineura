import { Link } from "react-router-dom";
import { LuChevronRight } from "react-icons/lu";
import { SITE_URL } from "../../constants/site";
import JsonLd from "../JsonLd/JsonLd";
import "./Breadcrumbs.scss";

interface Crumb {
  label: string;
  path: string;
}

/** Sayfa işaret yolu; son öğe bulunulan sayfadır ve link değildir. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const crumbs = [{ label: "Ana Sayfa", path: "/" }, ...items];

  return (
    <nav className="breadcrumbs" aria-label="Sayfa yolu">
      <ol className="breadcrumbs__list">
        {crumbs.map((c, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <li key={c.path} className="breadcrumbs__item">
              {isLast ? (
                <span className="breadcrumbs__current" aria-current="page">{c.label}</span>
              ) : (
                <>
                  <Link className="breadcrumbs__link" to={c.path}>{c.label}</Link>
                  <LuChevronRight aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: SITE_URL + c.path,
          })),
        }}
      />
    </nav>
  );
}
