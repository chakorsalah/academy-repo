import Link from "@/components/locale-link";
import { getDictionary } from "@/lib/i18n";

export default async function NotFound() {
  const t = await getDictionary();
  return (
    <main className="not-found-page">
      <section>
        <p className="kicker">{t.notFoundKicker}</p>
        <h1>{t.notFoundTitle}</h1>
        <p>{t.notFoundText}</p>
        <div>
          <Link href="/" className="button primary">
            {t.home}
          </Link>
          <Link href="/gastronomie-marocaine" className="button outline">
            {t.gastronomy}
          </Link>
          <Link href="/academie" className="button outline">
            {t.academy}
          </Link>
        </div>
      </section>
    </main>
  );
}
