function Heading({ label, title, description, position = "", children }) {
  return (
    <div className={position}>
      <div className="flex flex-col gap-3">
        <p className="block text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
          {label}
        </p>

        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
          {title}
        </h2>

        <p className="text-sm leading-relaxed text-slate-500 sm:text-base">
          {description}
        </p>
      </div>

      {children && <div className="mt-5 flex justify-center">{children}</div>}
    </div>
  );
}

export default Heading;
