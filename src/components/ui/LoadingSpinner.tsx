export const LoadingSpinner = () => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50 gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin shadow-lg"></div>
      </div>

      <div className="flex flex-col items-center">
        <span className="text-sm font-black text-slate-400 tracking-[0.3em] uppercase animate-pulse">
          Sistem Yükleniyor
        </span>
        <div className="flex gap-1 mt-2">
          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};
