"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="s s-white" style={{ minHeight: "70vh", paddingTop: 180 }}>
      <div className="wrap">
        <h1>Something went wrong</h1>
        <p style={{ marginTop: 20 }}>This page could not be shown. Try again in a moment.</p>
        <div className="row" style={{ marginTop: 32 }}>
          <button type="button" className="btn btn-solid" onClick={reset}><span>Try again</span></button>
        </div>
      </div>
    </section>
  );
}
