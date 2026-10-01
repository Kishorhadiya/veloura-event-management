export default function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-black gap-4">
      <div className="w-12 h-12 rounded-full border-4 border-amber-500 border-t-transparent animate-spin" />
      <p className="text-slate-400 text-sm font-semibold tracking-widest uppercase">Loading experience…</p>
    </div>
  );
}
