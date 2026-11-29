"use client";
import { useEffect } from "react";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) { useEffect(() => {}, []); return <main className="grid min-h-[60vh] place-items-center bg-night p-6 text-slate-100"><div className="text-center"><h2 className="text-xl font-semibold">Er ging iets mis</h2><p className="mt-2 text-sm text-slate-400">Probeer de pagina opnieuw te laden.</p><button className="mt-5 rounded-lg bg-electric px-4 py-2 text-sm font-semibold text-night" onClick={reset}>Opnieuw proberen</button></div></main>; }
