export const StatCard = ({
  title,
  children,
  footer,
  variant = "default",
}: any) => {
  const bgStyles: any = {
    danger: "bg-red-50 border-red-100",
    warning: "bg-amber-50 border-amber-100",
    default: "bg-slate-50 border-slate-100",
  };

  return (
    <div
      className={`p-8 rounded-[2.5rem] border-2 shadow-sm flex flex-col items-center ${bgStyles[variant]}`}
    >
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
        {title}
      </span>
      {children}
      {footer && (
        <p className="text-[9px] mt-4 text-slate-400 font-bold uppercase italic">
          {footer}
        </p>
      )}
    </div>
  );
};
