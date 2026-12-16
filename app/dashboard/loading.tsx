export default function DashboardLoading() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard" className="mx-auto max-w-6xl animate-pulse">
      <div className="h-4 w-28 rounded bg-[#e4e8ef]" />
      <div className="mt-4 h-9 w-64 rounded bg-[#e4e8ef]" />
      <div className="mt-3 h-4 w-96 max-w-full rounded bg-[#edf0f5]" />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[0, 1, 2].map((item) => <div key={item} className="h-56 rounded-2xl border border-[#e4e8ef] bg-white" />)}
      </div>
    </div>
  );
}
