const BASE_URL = 'https://api.neynar.com';
const API_KEY = import.meta.env.VITE_NEYNAR_API_KEY;
let DISABLE_REMOTE = false; // set true after we observe a 402 once per session

async function api(path, params = {}) {
  if (DISABLE_REMOTE) {
    const err = new Error('Neynar calls disabled for this session (free plan fallbacks active)');
    err.status = 402;
    throw err;
  }
  const url = new URL(path, BASE_URL);
  const { searchParams, method = 'GET', body } = params;
  if (searchParams) Object.entries(searchParams).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), {
    method,
    headers: {
      'accept': 'application/json',
      'content-type': 'application/json',
      'api_key': API_KEY ?? '',
      // Some Neynar deployments expect x-api-key; include both for compatibility
      'x-api-key': API_KEY ?? ''
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const text = await res.text();
    const err = new Error(`Neynar error ${res.status}: ${text}`);
    err.status = res.status;
    try { err.data = JSON.parse(text); } catch {}
    if (res.status === 402) {
      // Disable further remote calls to avoid noisy console/network on free plans
      DISABLE_REMOTE = true;
    }
    throw err;
  }
  return res.json();
}

const FALLBACK_TOPICS = [
  'bitcoin','ethereum','solana','arbitrum','optimism','polygon','base','defi','nft','memecoin',
  'airdrops','zksync','avalanche','web3','layer2','staking','ethereumnfts','ai','rwa','gaming'
];

export async function getTrendingTopics() {
  try {
    // Paid on some plans: best-effort try
    const data = await api('/v2/farcaster/trending-topics');
    const topics = data?.topics || data?.result || [];
    const norm = topics.map(t => (typeof t === 'string' ? { topic: t } : t));
    if (norm.length) return norm;
  } catch (e) {
    if (e?.status === 401 || e?.status === 402) {
      // Free-plan fallback
      return FALLBACK_TOPICS.map(t => ({ topic: t }));
    }
    // network or other errors -> also fallback to keep UX smooth
    return FALLBACK_TOPICS.map(t => ({ topic: t }));
  }
  // If empty result, still provide fallback for a better UX
  return FALLBACK_TOPICS.map(t => ({ topic: t }));
}

export async function searchCasts(topic) {
  if (!topic) return [];
  const t = String(topic).trim().replace(/^#/, '');
  // Prefer documented path; fallback to alternate path used in some references
  try {
    const data = await api('/v2/farcaster/search-casts', { searchParams: { query: t, q: t } });
    const out = data?.casts || data?.result?.casts || data?.result || [];
    if (out.length === 0) return fallbackCasts(t);
    return out;
  } catch (e1) {
    if (e1?.status === 402) return fallbackCasts(t); // feature not on current plan
    try {
      const data2 = await api('/v2/farcaster/cast/search', { searchParams: { query: t, q: t } });
      const out2 = data2?.casts || data2?.result?.casts || data2?.result || [];
      if (out2.length === 0) return fallbackCasts(t);
      return out2;
    } catch (e2) {
      if (e2?.status === 402) return fallbackCasts(t);
      // Try an alternate pluralized path used in some examples
      try {
        const data3 = await api('/v2/farcaster/casts/search', { searchParams: { query: t, q: t } });
        const out3 = data3?.casts || data3?.result?.casts || data3?.result || [];
        if (out3.length === 0) return fallbackCasts(t);
        return out3;
      } catch (e3) {
        throw e3;
      }
    }
  }
}

export function hasApiKey() {
  return Boolean(API_KEY);
}

export function isRemoteDisabled() {
  return DISABLE_REMOTE;
}

function fallbackCasts(topic) {
  const t = String(topic).replace(/^#/, '');
  const url = `https://warpcast.com/search?q=%23${encodeURIComponent(t)}`;
  // Return lightweight cast-like objects to render links
  return [
    { id: `fallback-${t}-1`, text: `Search #${t} on Warpcast`, author: { username: 'warpcast' }, url },
    { id: `fallback-${t}-2`, text: `Open more #${t} results`, author: { username: 'warpcast' }, url },
  ];
}
