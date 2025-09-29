import React, { useEffect, useMemo, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { profile } from '../lib/profile';
import { Github, Star, GitFork, Users, GitCommit, Activity, Globe, Linkedin, ExternalLink } from 'lucide-react';

type GitHubStats = {
    avatarUrl: string;
    name: string;
    login: string;
    followers: number;
    following: number;
    publicRepos: number;
    totalStars: number;
    totalForks: number;
    topLanguages: Array<{ lang: string; bytes: number; pct: number }>;
    recentPushes: number; // last ~30 events
    recentCalendar: Array<{ date: string; count: number }>; // last 30 days heatmap approximation
    topRepos: Array<{ name: string; stargazers: number; forks: number; language: string | null; html_url: string }>;
    htmlUrl: string;
};

type LeetCodeStats = {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    totalQuestions: number;
    totalEasy: number;
    totalMedium: number;
    totalHard: number;
    ranking?: number;
};

const CACHE_VERSION = 'v2';
const cacheKey = (u: string) => `gh_stats_${CACHE_VERSION}_${u}`;
const cacheTtlMs = 1000 * 60 * 60 * 6; // 6 hours

async function fetchGitHub(username: string): Promise<GitHubStats> {
    const envToken = (typeof import.meta !== 'undefined' && (import.meta as any)?.env?.VITE_GH_TOKEN) as string | undefined;
    // Read from localStorage only in browser
    let localToken: string | undefined;
    try { localToken = typeof window !== 'undefined' ? localStorage.getItem('gh_token') || undefined : undefined; } catch { }
    const token = (localToken || envToken)?.trim();
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    const ghFetch = (url: string) => fetch(url, { headers });

    const [userRes, reposRes, eventsRes] = await Promise.all([
        ghFetch(`https://api.github.com/users/${username}`),
        ghFetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner&sort=updated`),
        ghFetch(`https://api.github.com/users/${username}/events/public?per_page=30`),
    ]);
    if (!userRes.ok) throw new Error('GitHub user not found or rate-limited');
    const user = await userRes.json();
    const repos: any[] = reposRes.ok ? await reposRes.json() : [];
    const events: any[] = eventsRes.ok ? await eventsRes.json() : [];

    const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
    const totalForks = repos.reduce((acc, r) => acc + (r.forks_count || 0), 0);

    // More accurate languages by bytes: aggregate across top N repos (to keep within rate limits)
    const topN = [...repos]
        .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
        .slice(0, 20);
    const langMap = new Map<string, number>();
    try {
        const langJsons = await Promise.all(
            topN.map((r) => ghFetch(r.languages_url).then((res) => (res.ok ? res.json() : {})))
        );
        langJsons.forEach((obj) => {
            Object.entries(obj || {}).forEach(([lang, bytes]) => {
                const b = typeof bytes === 'number' ? bytes : 0;
                langMap.set(lang, (langMap.get(lang) || 0) + b);
            });
        });
    } catch {
        // Fallback to primary language counts per repo
        repos.forEach((r) => {
            const l = r.language as string | null;
            if (l) langMap.set(l, (langMap.get(l) || 0) + 1);
        });
    }
    const langEntries = Array.from(langMap.entries()).sort((a, b) => b[1] - a[1]);
    const totalBytes = langEntries.reduce((a, [, c]) => a + c, 0) || 1;
    const topLanguages = langEntries.slice(0, 6).map(([lang, bytes]) => ({ lang, bytes, pct: Math.round((bytes / totalBytes) * 100) }));

    // Approximate contributions from recent PushEvents
    const recentPushes = events
        .filter((e) => e.type === 'PushEvent')
        .reduce((acc, e) => acc + (e.payload?.size || e.payload?.commits?.length || 0), 0);

    // Build a 30-day calendar heatmap from event timestamps (approximation)
    const today = new Date();
    const heat = new Map<string, number>();
    for (let i = 0; i < 30; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        heat.set(key, 0);
    }
    events
        .filter((e) => e.type === 'PushEvent')
        .forEach((e) => {
            const dt = new Date(e.created_at);
            const key = dt.toISOString().slice(0, 10);
            if (heat.has(key)) heat.set(key, (heat.get(key) || 0) + (e.payload?.size || 0));
        });
    const recentCalendar = Array.from(heat.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([date, count]) => ({ date, count }));

    let topRepos = [...repos]
        .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
        .slice(0, 3)
        .map((r) => ({
            name: r.name,
            stargazers: r.stargazers_count || 0,
            forks: r.forks_count || 0,
            language: r.language as string | null,
            html_url: r.html_url,
        }));

    // Fallback: if topRepos somehow ends empty, use search API by stars
    if (!topRepos.length) {
        try {
            const searchRes = await ghFetch(`https://api.github.com/search/repositories?q=user:${username}&sort=stars&order=desc&per_page=3`);
            if (searchRes.ok) {
                const sj = await searchRes.json();
                const items = Array.isArray(sj.items) ? sj.items : [];
                topRepos = items.map((r: any) => ({
                    name: r.name,
                    stargazers: r.stargazers_count || 0,
                    forks: r.forks_count || 0,
                    language: r.language as string | null,
                    html_url: r.html_url,
                }));
            }
        } catch { }
    }

    return {
        avatarUrl: user.avatar_url,
        name: user.name || user.login,
        login: user.login,
        followers: user.followers || 0,
        following: user.following || 0,
        publicRepos: user.public_repos || (repos?.length ?? 0),
        totalStars,
        totalForks,
        topLanguages,
        recentPushes,
        recentCalendar,
        topRepos,
        htmlUrl: user.html_url,
    };
}

async function fetchLeetCode(username: string): Promise<LeetCodeStats> {
    const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);
    if (!res.ok) throw new Error('LeetCode API unavailable');
    const json = await res.json();
    return {
        totalSolved: json.totalSolved ?? 0,
        easySolved: json.easySolved ?? 0,
        totalEasy: json.totalEasy ?? 0,
        mediumSolved: json.mediumSolved ?? 0,
        totalMedium: json.totalMedium ?? 0,
        hardSolved: json.hardSolved ?? 0,
        totalHard: json.totalHard ?? 0,
        totalQuestions: json.totalQuestions ?? 0,
        ranking: json.ranking,
    };
}

const AnimatedNumber: React.FC<{ value: number; className?: string; suffix?: string }> = ({ value, className, suffix = '' }) => {
    const motionValue = useMotionValue(0);
    const rounded = useTransform(motionValue, (latest) => Math.floor(latest).toLocaleString());
    useEffect(() => {
        const controls = animate(motionValue, value, { duration: 0.9, ease: 'easeOut' });
        return controls.stop;
    }, [value]);
    return (
        <span className={className}>
            <motion.span>{rounded}</motion.span>
            {suffix}
        </span>
    );
};

function getGitHubHandle(url: string | undefined) {
    if (!url) return null;
    try {
        const u = new URL(url);
        const handle = u.pathname.replace(/^\//, '').replace(/\/$/, '');
        return handle || null;
    } catch {
        return null;
    }
}

const StatCard: React.FC<{ title: string; value: React.ReactNode; icon: React.ReactNode; subtitle?: string }> = ({ title, value, icon, subtitle }) => (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.03] p-5">
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl" aria-hidden />
        <div className="flex items-center justify-between">
            <div>
                <div className="text-xs text-white/60">{title}</div>
                <div className="mt-1 text-2xl font-semibold">{value}</div>
                {subtitle && <div className="mt-1 text-xs text-white/50">{subtitle}</div>}
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-white/80">{icon}</div>
        </div>
    </div>
);

const Bar: React.FC<{ pct: number }> = ({ pct }) => (
    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-emerald-400/80" style={{ width: `${pct}%` }} />
    </div>
);

const Chips: React.FC<{ items: string[] }> = ({ items }) => (
    <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {items.map((t) => (
            <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-white/80">
                {t}
            </span>
        ))}
    </div>
);

const Stats: React.FC = () => {
    const ghHandle = useMemo(() => getGitHubHandle(profile.social?.github), []);
    const lcHandle = useMemo(() => getGitHubHandle(profile.social?.leetcode), []);
    const [data, setData] = useState<GitHubStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lc, setLc] = useState<LeetCodeStats | null>(null);
    const [lcError, setLcError] = useState<string | null>(null);
    const [cardsOk, setCardsOk] = useState({ stats1: true, stats2: true, graph: true });

    useEffect(() => {
        let cancelled = false;
        async function run() {
            if (!ghHandle) {
                setLoading(false);
                return;
            }
            // Cache
            try {
                const raw = localStorage.getItem(cacheKey(ghHandle));
                if (raw) {
                    const cached = JSON.parse(raw);
                    const stale =
                        !cached?.data?.topRepos ||
                        !cached?.data?.recentCalendar ||
                        (Array.isArray(cached?.data?.topLanguages) && cached.data.topLanguages.length > 0 &&
                            cached.data.topLanguages[0] && cached.data.topLanguages[0].bytes === undefined);
                    if (!stale && Date.now() - cached.ts < cacheTtlMs) {
                        setData(cached.data);
                        setLoading(false);
                        return;
                    }
                }
            } catch { }

            try {
                const stats = await fetchGitHub(ghHandle);
                if (cancelled) return;
                setData(stats);
                setLoading(false);
                try {
                    localStorage.setItem(cacheKey(ghHandle), JSON.stringify({ ts: Date.now(), data: stats }));
                } catch { }
            } catch (e: any) {
                if (cancelled) return;
                setError(e?.message || 'Failed to load stats');
                setLoading(false);
            }
        }
        run();
        return () => {
            cancelled = true;
        };
    }, [ghHandle]);

    useEffect(() => {
        let cancelled = false;
        async function run() {
            if (!lcHandle) return;
            try {
                const s = await fetchLeetCode(lcHandle);
                if (cancelled) return;
                setLc(s);
            } catch (e: any) {
                if (cancelled) return;
                setLcError(e?.message || 'Failed to load LeetCode stats');
            }
        }
        run();
        return () => {
            cancelled = true;
        };
    }, [lcHandle]);

    return (
        <section id="stats" className="scroll-mt-24 pb-24 sm:pb-12">
            <div className="relative mx-auto max-w-6xl px-3 sm:px-4">
                {/* Backdrop accents */}
                <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(50%_50%_at_50%_50%,black,transparent)]">
                    <div className="absolute -top-16 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-400/20 via-cyan-400/20 to-purple-400/10 blur-3xl" />
                </div>

                <div className="flex items-center gap-2" aria-label="Stats section header">
                    <h2 className="text-2xl font-semibold">Stats</h2>
                    <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                </div>
                <p className="text-sm text-white/60">Proof of work — live GitHub activity and breakdowns</p>

                {/* KPI row */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Recent contributions"
                        value={loading ? '—' : <AnimatedNumber value={data?.recentPushes ?? 0} className="tabular-nums" />}
                        icon={<GitCommit className="h-5 w-5" />}
                        subtitle="Last ~30 events"
                    />
                    <StatCard
                        title="Repositories"
                        value={loading ? '—' : <AnimatedNumber value={data?.publicRepos ?? 0} className="tabular-nums" />}
                        icon={<Github className="h-5 w-5" />}
                    />
                    <StatCard
                        title="Stars"
                        value={loading ? '—' : <AnimatedNumber value={data?.totalStars ?? 0} className="tabular-nums" />}
                        icon={<Star className="h-5 w-5" />}
                    />
                    <StatCard
                        title="Followers"
                        value={loading ? '—' : <AnimatedNumber value={data?.followers ?? 0} className="tabular-nums" />}
                        icon={<Users className="h-5 w-5" />}
                    />
                </div>

                <div className="mt-6 grid gap-4 sm:gap-6 lg:grid-cols-3">
                    {/* Top languages */
                    }
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 order-2 lg:order-1 overflow-hidden">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-xs text-white/60">Top languages</div>
                                <div className="mt-1 text-sm text-white/80">By bytes across top repositories</div>
                            </div>
                            <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-white/80">
                                <Activity className="h-5 w-5" />
                            </div>
                        </div>
                        <div className="mt-4 space-y-3">
                            {(loading || !data?.topLanguages?.length) && (
                                <div className="text-sm text-white/50">{loading ? 'Loading…' : 'No language data found'}</div>
                            )}
                            {data?.topLanguages?.map((l) => (
                                <div key={l.lang}>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-white/80">{l.lang}</span>
                                        <span className="text-white/60">{l.pct}%</span>
                                    </div>
                                    <Bar pct={l.pct} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* GitHub profile card */}
                    <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.03] p-5 order-1 lg:order-2 overflow-hidden">
                        <div className="flex items-center gap-4">
                            <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                                {data?.avatarUrl ? (
                                    <img src={data.avatarUrl} alt={`GitHub avatar of ${data?.login || ghHandle || 'user'}`} className="h-full w-full object-cover" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                                ) : (
                                    <div className="h-full w-full animate-pulse bg-white/10" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <div className="truncate text-sm text-white/60">@{data?.login || ghHandle || '—'}</div>
                                <div className="truncate text-lg font-medium">{data?.name || 'GitHub'}</div>
                                <Chips items={[`${data?.following ?? 0} following`, `${data?.followers ?? 0} followers`, `${data?.totalForks ?? 0} forks`]} />
                            </div>
                            <a
                                href={data?.htmlUrl || (ghHandle ? `https://github.com/${ghHandle}` : '#')}
                                target={ghHandle ? '_blank' : undefined}
                                rel={ghHandle ? 'noreferrer' : undefined}
                                className="ml-auto inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/90 transition hover:bg-white/10"
                            >
                                <Github className="h-4 w-4" /> View
                            </a>
                        </div>
                        <div className='mt-4 flex flex-col gap-2 justify-center'>
                            {cardsOk.stats1 ? (
                                <img
                                    src={`https://github-readme-stats.vercel.app/api?username=${ghHandle || 'vansh1505'}&theme=dark&hide_border=false&include_all_commits=false&count_private=false`}
                                    alt="GitHub stats card"
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-auto"
                                    onError={() => setCardsOk((s) => ({ ...s, stats1: false }))}
                                />
                            ) : (
                                <div className="h-28 w-full rounded-lg border border-white/10 bg-white/[0.04]" aria-label="Stats unavailable" />
                            )}
                            {cardsOk.stats2 ? (
                                <img
                                    src={`https://github-readme-streak-stats.herokuapp.com?user=${ghHandle || 'vansh1505'}&theme=dark&hide_border=false`}
                                    alt="GitHub streaks card"
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-auto"
                                    onError={() => setCardsOk((s) => ({ ...s, stats2: false }))}
                                />
                            ) : (
                                <div className="h-24 w-full rounded-lg border border-white/10 bg-white/[0.04]" aria-label="Streaks unavailable" />
                            )}
                        </div>
                    </div>

                    {/* top repositories */}
                    <div className='rounded-2xl border border-white/10 bg-white/[0.04] p-5 lg:row-span-1 order-3 lg:order-3 overflow-hidden'>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-xs text-white/60">Top repositories</div>
                                <div className="mt-1 text-sm text-white/80">By stars</div>
                            </div>
                            {ghHandle && (
                              <a
                                href={`https://github.com/${ghHandle}?tab=repositories&q=&sort=stargazers`}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="text-xs text-white/70 hover:text-white/90 underline underline-offset-4"
                              >
                                View all
                              </a>
                            )}
                        </div>
                        {/* Mobile: horizontal scroll with snap, Desktop: stacked */}
                        <div className="mt-3 -mx-3 px-3 flex gap-3 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0 md:grid md:grid-rows-3 md:overflow-visible">
                            {data?.topRepos?.map((r) => (
                                <a key={r.name} href={r.html_url} target="_blank" rel="noreferrer noopener" className="min-w-[240px] snap-start md:min-w-0 group rounded-xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                                    <div className="truncate font-medium group-hover:text-white">{r.name}</div>
                                    <div className="mt-1 text-xs text-white/60">{r.language ?? '—'}</div>
                                    <div className="mt-2 flex items-center gap-3 text-xs text-white/70">
                                        <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" /> {r.stargazers}</span>
                                        <span className="inline-flex items-center gap-1"><GitFork className="h-3.5 w-3.5" /> {r.forks}</span>
                                    </div>
                                </a>
                            ))}
                            {!data?.topRepos?.length && <div className="text-sm text-white/50">{loading ? 'Loading…' : 'No repositories found'}</div>}
                        </div>
                    </div>

                </div>

                {/* Second row: Activity heatmap and LeetCode */}
                <div className="mt-6 grid gap-4 sm:gap-5 lg:grid-cols-4">
                    {/* Top repositories */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 lg:col-span-2 overflow-hidden">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-xs text-white/60">Recent activity</div>
                                <div className="mt-1 text-sm text-white/80">Commits in last 30 days</div>
                            </div>
                        </div>
                        <div className="mt-4 overflow-auto">
                            {cardsOk.graph ? (
                                <img
                                    src={`https://contribution.oooo.so/_/${ghHandle || 'vansh1505'}?format=svg&weeks=50&widget_size=large&dark=true`}
                                    alt="GitHub contribution graph"
                                    className='w-full h-auto'
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    onError={() => setCardsOk((s) => ({ ...s, graph: false }))}
                                />
                            ) : (
                                <div className="h-32 w-full rounded-xl border border-white/10 bg-white/[0.04]" aria-label="Contribution graph unavailable" />
                            )}
                        </div>
                    </div>

                    {/* LeetCode stats */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-xs text-white/60">LeetCode</div>
                                <div className="mt-1 text-sm text-white/80">Solved problems breakdown</div>
                            </div>
                            <a
                                href={profile.social.leetcode}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs text-white/80 hover:bg-white/10"
                            >
                                <p className='flex items-center gap-1'>
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/leetcode/leetcode-line.svg" className='h-4 w-4 invert brightness-0 sepia saturate-200 hue-rotate-180' />
                                    <span>View Profile</span>
                                </p>
                            </a>
                        </div>
                        <div className="mt-4 grid grid-cols-2 items-center gap-6">
                            {/* Donut */}
                            <div
                                className="relative mx-auto h-28 w-28 rounded-full"
                                style={{
                                    background: lc
                                        ? `conic-gradient(#34d399 ${Math.min(100, (lc.totalSolved / Math.max(1, lc.totalQuestions)) * 100)}%, rgba(255,255,255,0.1) 0)`
                                        : 'rgba(255,255,255,0.08)',
                                }}
                                aria-label="Total solved"
                                title={lc ? `${lc.totalSolved}/${lc.totalQuestions} solved` : 'Loading…'}
                            >
                                <div className="absolute inset-2 rounded-full bg-black/60 backdrop-blur" />
                                <div className="absolute inset-0 grid place-items-center text-center">
                                    <div className="text-lg font-semibold">{lc ? lc.totalSolved : '—'}</div>
                                    <div className="text-[10px] text-white/60">Solved</div>
                                </div>
                            </div>
                            {/* Bars */}
                            <div className="space-y-2">
                                <div>
                                    <div className="flex items-center justify-between text-xs text-white/70"><span>Easy</span><span>{lc?.easySolved ?? '—'}</span></div>
                                    <Bar pct={lc ? Math.round((lc.easySolved / Math.max(1, lc.totalEasy)) * 100) : 0} />
                                </div>
                                <div>
                                    <div className="flex items-center justify-between text-xs text-white/70"><span>Medium</span><span>{lc?.mediumSolved ?? '—'}</span></div>
                                    <Bar pct={lc ? Math.round((lc.mediumSolved / Math.max(1, lc.totalMedium)) * 100) : 0} />
                                </div>
                                <div>
                                    <div className="flex items-center justify-between text-xs text-white/70"><span>Hard</span><span>{lc?.hardSolved ?? '—'}</span></div>
                                    <Bar pct={lc ? Math.round((lc.hardSolved / Math.max(1, lc.totalHard)) * 100) : 0} />
                                </div>
                                <div className="mt-1 text-xs text-white/60 flex items-center gap-1"><Globe className='h-4 w-4' />Ranking: {lc?.ranking ? `${lc.ranking.toLocaleString()}` : '—'}</div>
                                {lcError && <div className="text-xs text-red-300">{lcError}</div>}
                            </div>
                        </div>
                    </div>
                    <motion.div
                        className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.03] p-5 lg:col-span-1"
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                        {/* Brand accent */}
                        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#0A66C2]/10 blur-3xl" aria-hidden />

                        <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <div className="text-xs text-white/60">LinkedIn</div>
                                <div className="mt-1 text-sm text-white/80">Featured post</div>
                            </div>
                            <a
                                href={profile.social.linkedin || '#'}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/90 transition hover:bg-white/10"
                            >
                                <Linkedin className="h-4 w-4" /> Connect
                            </a>
                        </div>

                        {/* Preview */}
                        <a
                            href="https://www.linkedin.com/posts/vansh1505_iccsai-webwars-ieeegusb-activity-7356965081001218051-e9D7?utm_source=share&utm_medium=member_desktop&rcm=ACoAADidBEMBYK2E3gDJxFQtjtZMARBnoZrTfH8"
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-4 block overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:bg-white/10"
                        >
                            <div className="relative">
                                <img
                                    src={'https://media.licdn.com/dms/image/v2/D5622AQG6egb6JUGHWA/feedshare-shrink_2048_1536/B56ZhkwvLkH0CA-/0/1754037158516?e=1761782400&v=beta&t=TBvaZSbdN6C5Qv8jHXVAv9Y3glHkMPa-wSRiD4TcALQ'}
                                    alt={'LinkedIn post preview'}
                                    className="aspect-[16/7] w-full object-cover"
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/40 px-2 py-1 text-[10px] text-white/80 backdrop-blur">
                                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#0A66C2]" /> Featured
                                </div>
                            </div>
                            <div className="p-3">
                                <div className="line-clamp-1 text-sm font-medium">🥈 Our Team Renderix secured 2nd Place at the hackathon!</div>
                                <div className="mt-1 line-clamp-1 text-xs text-white/70">WebWars 2025 recap and learnings from building at speed with quality.</div>
                                <div className="mt-3 flex items-center gap-2 text-xs text-white/70">
                                    <ExternalLink className="h-3.5 w-3.5" /> View on LinkedIn
                                </div>
                            </div>
                        </a>
                    </motion.div>
                </div>

                {error && (
                    <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/5 p-3 text-sm text-red-200">
                        {error} — try again later or add a GitHub token via a serverless proxy to raise rate limits.
                    </div>
                )}
            </div>
        </section>
    );
};

export default Stats;
