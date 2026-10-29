import { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";
import type { Movie } from "../../types/movie";
import { API } from "../../services/api";
import { usePoster } from "../../hooks/usePoster";
import MovieCard from "../../components/MovieCard/MovieCard";
import { useGoBack } from "../../hooks/useGoBack";
import NotFoundPage from "../notfound/NotFoundPage";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { GENRE_TR } from "../../constants/genres";
import { usePageMeta } from "../../hooks/usePageMeta";
import "./CategoryDetailPage.scss";

function HeroBanner({ movie }: { movie: Movie | null }) {
  const { url, gradient, onError } = usePoster(movie);
  if (!movie) return <div className="cat-hero cat-hero--empty" />;
  return (
    <div className="cat-hero">
      {url ? (
        <img className="cat-hero__bg" src={url} alt="" onError={onError} />
      ) : (
        <div className="cat-hero__bg-ph" style={{ background: gradient }} />
      )}
      <div className="cat-hero__overlay" />
    </div>
  );
}

export default function CategoryDetailPage() {
  const { genre = "" } = useParams<{ genre: string }>();
  if (!(genre in GENRE_TR)) {
    return <NotFoundPage title="Kategori bulunamadı" message="Böyle bir film türü yok. Tüm türleri ana sayfada bulabilirsin." />;
  }
  return <CategoryContent genre={genre} />;
}

function CategoryContent({ genre }: { genre: string }) {
  const goBack = useGoBack();
  usePageMeta({
    title: `En İyi ${GENRE_TR[genre]} Filmleri`,
    description: `İzleyicilerin en yüksek puan verdiği ${GENRE_TR[genre]} filmleri: puanları, oyuncuları, fragmanları ve benzer film önerileri.`,
  });
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setMovies([]);
    API.recommend({ genre, min_rating: 3.0, n: 20 })
      .then(setMovies)
      .catch(() => {})
      .finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [genre]);

  const bannerMovie = useMemo(() => {
    if (!movies.length) return null;
    const idx = Math.floor(Math.random() * Math.min(5, movies.length));
    return movies[idx];
  }, [movies]);

  const title = `${GENRE_TR[genre]} Filmleri`;

  return (
    <div className="cat-page">
      <HeroBanner movie={bannerMovie} />

      <div className="cat-page__body">
        <div className="cat-page__head">
          <button className="cat-page__back" onClick={goBack}>
            <LuArrowLeft aria-hidden="true" className="cat-page__back-icon" />
            <span>Geri</span>
          </button>
          <Breadcrumbs items={[{ label: title, path: `/category/${genre}` }]} />
          <h1 className="cat-page__title">{title}</h1>
          {!loading && (
            <p className="cat-page__count">{movies.length} film listeleniyor</p>
          )}
        </div>

        {loading ? (
          <div className="cat-page__loading">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="cat-page__skeleton" />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <p className="cat-page__empty">Bu kategoride film bulunamadı.</p>
        ) : (
          <div className="cat-page__grid">
            {movies.map((m) => (
              <MovieCard key={m.movieId} movie={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
