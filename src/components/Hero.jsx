import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { resolveProductImage } from "../utils/image";
import useI18n from "../hooks/useI18n";
import Icon from "./Icon";

// تم الاضافه: الجزء الكبير فى اول الصفحه الرئيسيه (Hero)
// خلفيه غامقه بالوان المتجر + دواير ملونه بتتحرك + عنوان كبير + زرارين
// و على الجنب صور 3 منتجات مميزه طايره (بتيجى من قاعده البيانات)
export default function Hero() {
  const { t, tr, price } = useI18n();
  // المنتجات المميزه (اتجابت فى الصفحه الرئيسيه)
  const featured = useSelector((state) => state.products.featuredItems);
  // اول 3 منتجات بس للعرض
  const showcase = featured.slice(0, 3);

  return (
    <section className="hero">
      {/* الدواير الملونه اللى بتتحرك فى الخلفيه (ديكور بس) */}
      <span className="hero-orb hero-orb-1" aria-hidden="true" />
      <span className="hero-orb hero-orb-2" aria-hidden="true" />
      <span className="hero-orb hero-orb-3" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="container position-relative">
        <div className="row align-items-center g-5">
          {/* الكلام و الزراير */}
          <div className="col-lg-6 text-center text-lg-start">
            <span className="hero-chip reveal">
              <span className="hero-chip-dot" /> {t("hero.chip")}
            </span>
            <h1 className="hero-title reveal" style={{ "--i": 1 }}>
              {t("hero.titleA")} <span className="text-gradient">{t("hero.titleB")}</span>
            </h1>
            <p className="hero-text reveal" style={{ "--i": 2 }}>{t("hero.text")}</p>
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start reveal" style={{ "--i": 3 }}>
              <a href="#products" className="btn btn-accent btn-lg btn-glow-accent px-4">
                {t("hero.shopNow")} <Icon name="arrow" size={18} className="flip-rtl" />
              </a>
              <Link to={`/?category=${encodeURIComponent("موبايلات")}#products`} className="btn btn-glass btn-lg px-4">
                {t("hero.phones")}
              </Link>
            </div>
            {/* ارقام سريعه */}
            <div className="hero-stats reveal" style={{ "--i": 4 }}>
              <div><b>100+</b><span>{t("hero.statProducts")}</span></div>
              <div><b>27</b><span>{t("hero.statCities")}</span></div>
              <div><b>4</b><span>{t("hero.statPay")}</span></div>
            </div>
          </div>

          {/* صور المنتجات الطايره (كمبيوتر و تابلت بس) */}
          <div className="col-lg-6 d-none d-md-block">
            <div className="hero-stage">
              {showcase.map((p, i) => (
                <Link key={p.id} to={`/products/${p.id}`} className={`hero-float hero-float-${i + 1}`}>
                  <img src={resolveProductImage(p.image)} alt={tr(p, "name")} loading="eager" />
                  <div className="hero-float-info">
                    <span className="line-clamp-2">{tr(p, "name")}</span>
                    <b>{price(p.price)}</b>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
