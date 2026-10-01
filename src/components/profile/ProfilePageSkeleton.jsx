export default function ProfilePageSkeleton() {
  return (
    <div className="min-h-screen bg-[#050816] pt-28 pb-20 px-4 sm:px-6 animate-pulse">
      <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-4 h-[520px] rounded-[28px] bg-[#101A2F]/80 border border-white/5" />
        <div className="xl:col-span-8 space-y-6">
          <div className="h-14 rounded-2xl bg-[#101A2F]/80 border border-white/5" />
          <div className="h-48 rounded-2xl bg-[#101A2F]/60 border border-white/5" />
          <div className="h-48 rounded-2xl bg-[#101A2F]/60 border border-white/5" />
          <div className="h-32 rounded-2xl bg-[#101A2F]/60 border border-white/5" />
        </div>
      </div>
    </div>
  );
}
