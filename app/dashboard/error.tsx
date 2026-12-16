"use client";

export default function DashboardError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="card mx-auto max-w-2xl p-8 text-center" role="alert">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#fff0ef] text-xl text-[#b63b35]">!</span>
      <h1 className="mt-5 text-2xl font-extrabold">We couldn’t load this page</h1>
      <p className="mt-2 text-[#68738a]">Your data is safe. Try loading the dashboard again.</p>
      <button className="btn btn-primary mt-6" onClick={reset}>Try again</button>
    </div>
  );
}
