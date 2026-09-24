import heroImg from "../assets/hero.png";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-2">
      <div className="flex flex-col items-center justify-between gap-10 lg:flex-row">
        <div className="w-full max-w-3xl">
          <h1 className="mb-5 text-2xl font-medium tracking-wide text-slate-800 sm:text-3xl lg:text-5xl lg:leading-tight xl:text-6xl">
            Jual & Beli Apa Saja Melalui{" "}
            <span className="bg-violet-gradient bg-clip-text text-transparent">
              PASARAYA
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-500 sm:text-lg">
            Marketplace terpercaya untuk memenuhi berbagai kebutuhan mulai dari
            fashion, elektronik, keperluan rumah tangga, hingga produk lokal
            pilihan dengan transaksi aman dan pengiriman cepat.
          </p>

          <div className="flex flex-wrap gap-3 pt-6 lg:pt-8">
            <Button
              onClick={() => navigate("/products")}
              variant="primary"
              className="shadow-lg transition-transform hover:-translate-y-1"
            >
              Jelajahi Produk
            </Button>
          </div>
        </div>

        <div className="hidden w-full max-w-xs lg:block lg:max-w-xl">
          <img
            src={heroImg}
            alt="hero-image"
            className="w-full object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;
