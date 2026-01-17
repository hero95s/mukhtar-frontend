// Configure your backend base URL in config.js (window.API_BASE).
// - Local dev (single server): leave API_BASE empty to use same-origin.
// - Production (static frontend + separate backend): set API_BASE to your backend URL.
const API_BASE = (typeof window !== "undefined" && window.API_BASE) ? String(window.API_BASE).replace(/\/$/, "") : "";

async function api(url, method="GET", body=null, token=null){
  const opts = { method, headers: { "Content-Type":"application/json" } };
  if(token) opts.headers.Authorization = "Bearer " + token;
  if(body) opts.body = JSON.stringify(body);

  const fullUrl = (API_BASE && String(url).startsWith("/")) ? (API_BASE + url) : url;
  const r = await fetch(fullUrl, opts);
  const data = await r.json().catch(()=> ({}));
  if(!r.ok) throw new Error(data.message || "Request failed");
  return data;
}
