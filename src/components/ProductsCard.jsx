import Button from "./Button";

function ProductsCard({ title, price, image, alt = "", rating, count }) {
  return (
    <div className="flex flex-col bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 h-full group">
      <div className="relative w-full h-40 sm:h-52 bg-gray-50 p-4 overflow-hidden flex items-center justify-center">
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex items-center gap-1.5 text-slate-500 mb-2 text-xs sm:text-sm">
          <span className="flex items-center text-amber-500 font-medium">
            ★ {rating || "0.0"}
          </span>
          <span>•</span>
          <span className="text-slate-400">{count || 0} Terjual</span>
        </div>

        <h3 className="text-xs sm:text-sm font-medium text-slate-800 mb-3 line-clamp-2 leading-snug">
          {title}
        </h3>

        <div className="flex justify-between items-center mt-auto pt-2 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">
              Harga
            </span>
            <span className="font-bold text-sm sm:text-base text-slate-900">
              $ {price}
            </span>
          </div>

          <Button
            variant="secondary"
            className="py-1.5 px-3 sm:py-2 sm:px-4 text-xs sm:text-sm rounded-xl font-medium"
          >
            Detail
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductsCard;
