"use client";

import { useState } from "react";
import { dateToUnixTimestamp, unixTimestampToDate } from "@/lib/textUtilities";

export default function UnixTimestampClient() {
  const [timestamp, setTimestamp] = useState(() => Math.floor(Date.now() / 1000).toString());
  const [dateInput, setDateInput] = useState(() => new Date().toISOString().slice(0, 16));
  const [dateResult, setDateResult] = useState<Date | null>(() => new Date());
  const [unixResult, setUnixResult] = useState(() => Math.floor(Date.now() / 1000));
  const [error, setError] = useState("");
  function convertTimestamp() { try { setDateResult(unixTimestampToDate(Number(timestamp))); setError(""); } catch (cause) { setError(cause instanceof Error ? cause.message : "Invalid timestamp."); } }
  function convertDate() { try { setUnixResult(dateToUnixTimestamp(dateInput)); setError(""); } catch (cause) { setError(cause instanceof Error ? cause.message : "Invalid date."); } }
  return <div className="grid gap-6 md:grid-cols-2"><section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-bold text-gray-900">Unix timestamp to date</h2><label className="mt-5 block"><span className="mb-2 block text-sm font-semibold text-gray-900">Seconds or milliseconds</span><input value={timestamp} onChange={(event) => setTimestamp(event.target.value)} inputMode="numeric" className="w-full rounded-lg border border-gray-300 px-3 py-3 font-mono text-gray-900" /></label><button onClick={convertTimestamp} className="mt-4 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white">Convert timestamp</button>{dateResult && <div className="mt-5 rounded-xl bg-gray-50 p-4 text-sm"><p><strong>UTC:</strong> {dateResult.toISOString()}</p><p className="mt-2"><strong>Your timezone:</strong> {dateResult.toLocaleString()}</p></div>}</section><section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"><h2 className="text-xl font-bold text-gray-900">Date to Unix timestamp</h2><label className="mt-5 block"><span className="mb-2 block text-sm font-semibold text-gray-900">Date and local time</span><input type="datetime-local" value={dateInput} onChange={(event) => setDateInput(event.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900" /></label><button onClick={convertDate} className="mt-4 rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white">Convert date</button><div className="mt-5 rounded-xl bg-gray-50 p-4"><p className="text-sm text-gray-500">Unix seconds</p><p className="mt-1 break-all font-mono text-2xl font-bold text-gray-900">{unixResult}</p><p className="mt-3 text-sm text-gray-500">Milliseconds: {unixResult * 1000}</p></div></section>{error && <p role="alert" className="md:col-span-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}</div>;
}
