import React, { useEffect, useMemo, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { profile } from '../lib/profile';
import { Github, Star, GitFork, Activity, Linkedin, Trophy, Flame, Zap, Bug } from 'lucide-react';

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
    streak?: number;
    totalSubmissionNum?: number;
    totalActiveDays?: number;
};

type LeetCodeContest = {
    contestRating: number;
    contestGlobalRanking: number;
    contestTopPercentage: number;
    contestAttended: number;
    contestBadge: string | null;
    recentContests: Array<{
        title: string;
        ranking: number;
        problemsSolved: number;
        totalProblems: number;
        finishTime: string;
        rating: number;
        ratingChange: number;
    }>;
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
    // Using alfa-leetcode-api for all LeetCode data
    const res = await fetch(`https://alfa-leetcode-api.onrender.com/${username}/profile`);
    if (!res.ok) throw new Error('LeetCode API unavailable');
    const json = await res.json();
    
    // Calculate totalActiveDays from submissionCalendar (already in /profile response)
    let totalActiveDays: number | undefined;
    let streak: number | undefined;
    
    if (json.submissionCalendar) {
        const calendar = typeof json.submissionCalendar === 'string' 
            ? JSON.parse(json.submissionCalendar) 
            : json.submissionCalendar;
        
        // Count days with at least 1 submission
        totalActiveDays = Object.keys(calendar).filter(k => calendar[k] > 0).length;
        
        // Calculate current streak properly
        // Convert all timestamps to day numbers (days since epoch)
        const oneDaySeconds = 86400;
        const activeDaysSet = new Set<number>();
        
        for (const ts of Object.keys(calendar)) {
            if (calendar[ts] > 0) {
                // Normalize to day number (floor to start of day)
                const dayNum = Math.floor(Number(ts) / oneDaySeconds);
                activeDaysSet.add(dayNum);
            }
        }
        
        // Start from today and count consecutive days backwards
        const todayDayNum = Math.floor(Date.now() / 1000 / oneDaySeconds);
        let currentStreak = 0;
        
        // Check if today has a submission, if not start from yesterday
        let checkDay = todayDayNum;
        if (!activeDaysSet.has(checkDay)) {
            checkDay = todayDayNum - 1;
        }
        
        // Count consecutive days
        while (activeDaysSet.has(checkDay)) {
            currentStreak++;
            checkDay--;
        }
        
        streak = currentStreak;
    }
    
    return {
        totalSolved: json.totalSolved ?? 0,
        totalSubmissionNum: json.totalSubmissions?.[0]?.submissions ?? 0,
        easySolved: json.easySolved ?? 0,
        totalEasy: json.totalEasy ?? 800,
        mediumSolved: json.mediumSolved ?? 0,
        totalMedium: json.totalMedium ?? 1700,
        hardSolved: json.hardSolved ?? 0,
        totalHard: json.totalHard ?? 700,
        totalQuestions: (json.totalEasy ?? 800) + (json.totalMedium ?? 1700) + (json.totalHard ?? 700),
        ranking: json.ranking,
        streak,
        totalActiveDays,
    };
}

async function fetchLeetCodeContest(username: string): Promise<LeetCodeContest> {
    // Using alfa-leetcode-api for contest data
    const [contestRes, historyRes] = await Promise.all([
        fetch(`https://alfa-leetcode-api.onrender.com/${username}/contest`),
        fetch(`https://alfa-leetcode-api.onrender.com/${username}/contest/history`),
    ]);

    const contestData = contestRes.ok ? await contestRes.json() : {};
    const historyData = historyRes.ok ? await historyRes.json() : { contestHistory: [] };

    // Filter attended contests (those with non-zero ranking)
    const allAttended = (historyData.contestHistory || [])
        .filter((c: any) => c.attended && c.ranking > 0);
    
    // Get the most recent contests (reverse to show newest first)
    // The API returns contests with `rating` being the rating AFTER that contest
    // So rating change = current rating - previous contest's rating
    const recentAttended = [...allAttended].reverse().slice(0, 5);
    
    const attendedContests = recentAttended.map((c: any, idx: number) => {
        const currentRating = Math.round(c.rating || 0);
        // The previous contest in original order is at reverse index + 1
        // Which means in the reversed array, we need to look at the original array
        const originalIdx = allAttended.length - 1 - idx;
        const prevContest = allAttended[originalIdx - 1]; // previous in chronological order
        const prevRating = prevContest ? Math.round(prevContest.rating || 0) : currentRating;
        const ratingChange = currentRating - prevRating;
        
        return {
            title: c.contest?.title || 'Contest',
            ranking: c.ranking || 0,
            problemsSolved: c.problemsSolved || 0,
            totalProblems: c.totalProblems || 4,
            finishTime: c.finishTimeInSeconds ? `${Math.floor(c.finishTimeInSeconds / 60)}m` : '—',
            rating: currentRating,
            ratingChange,
        };
    });

    return {
        contestRating: Math.round(contestData.contestRating || 0),
        contestGlobalRanking: contestData.contestGlobalRanking || 0,
        contestTopPercentage: parseFloat((contestData.contestTopPercentage || 100).toFixed(2)),
        contestAttended: contestData.contestAttend || attendedContests.length,
        contestBadge: contestData.contestBadges?.name || null,
        recentContests: attendedContests,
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

const Bar: React.FC<{ pct: number }> = ({ pct }) => (
    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-emerald-400/80" style={{ width: `${pct}%` }} />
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
    const [lcContest, setLcContest] = useState<LeetCodeContest | null>(null);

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

    useEffect(() => {
        let cancelled = false;
        async function run() {
            if (!lcHandle) return;
            try {
                const c = await fetchLeetCodeContest(lcHandle);
                if (cancelled) return;
                setLcContest(c);
            } catch {
                // Contest data is optional, fail silently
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
                <p className="text-sm text-white/60">Proof of work — live metrics across platforms</p>


                {/* Row 2: Key Competitive Metrics - 4 cards */}
                <div className="mt-6 grid gap-3 grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-white/60">Contest Rating on LeetCode</span>
                            <span className="text-amber-400"><Trophy /></span>
                        </div>
                        <div className="mt-1 text-2xl font-bold tabular-nums text-amber-300">
                            {lcContest ? <AnimatedNumber value={lcContest.contestRating} /> : '—'}
                        </div>
                        <div className="mt-1 text-xs text-white/50">Top {lcContest?.contestTopPercentage ?? '—'}%</div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-white/60">Problems Solved on LeetCode</span>
                            <span className="text-emerald-400"><Bug /></span>
                        </div>
                        <div className="mt-1 text-2xl font-bold tabular-nums">
                            {lc ? <AnimatedNumber value={lc.totalSolved} /> : '—'}
                        </div>
                        {/* <div className="mt-1 text-xs text-white/50">Ranking #{lc?.ranking?.toLocaleString() ?? '—'}</div> */}
                        <div className="mt-1 text-xs text-white/50">Total Submissions {lc?.totalSubmissionNum?.toLocaleString() ?? '—'}</div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-white/60">Active Days on LeetCode</span>
                            <span className="text-orange-400"><Flame /></span>
                        </div>
                        <div className="mt-1 text-2xl font-bold tabular-nums">
                            {lc?.totalActiveDays !== undefined ? <AnimatedNumber value={lc.totalActiveDays} /> : '—'}
                        </div>
                        <div className="mt-1 text-xs text-white/50">
                            {lc?.streak !== undefined ? `${lc.streak} day streak` : '— day streak'}
                        </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-white/60">Contests on LeetCode</span>
                            <span className="text-cyan-400"><Zap /></span>
                        </div>
                        <div className="mt-1 text-2xl font-bold tabular-nums">
                            {lcContest ? <AnimatedNumber value={lcContest.contestAttended} /> : '—'}
                        </div>
                        <div className="mt-1 text-xs text-white/50">
                            {lcContest ? `#${lcContest.contestGlobalRanking} Global Ranking` : '—  Global Ranking'}
                        </div>
                    </div>
                </div>

                {/* Row 3: Main Grid - Languages, LeetCode Breakdown, Contest Performance */}
                <div className="mt-6 grid gap-4 lg:grid-cols-3">
                    {/* Languages */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <div className="text-xs text-white/60">Top Languages</div>
                                <div className="mt-0.5 text-sm text-white/80">By code volume</div>
                            </div>
                            <Activity className="h-5 w-5 text-white/40" />
                        </div>
                        <div className="space-y-3">
                            {(loading || !data?.topLanguages?.length) && (
                                <div className="text-sm text-white/50">{loading ? 'Loading…' : 'No data'}</div>
                            )}
                            {data?.topLanguages?.slice(0, 5).map((l) => (
                                <div key={l.lang}>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-white/80">{l.lang}</span>
                                        <span className="text-white/60 tabular-nums">{l.pct}%</span>
                                    </div>
                                    <Bar pct={l.pct} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* LeetCode Breakdown */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <div className="text-xs text-white/60">LeetCode</div>
                                <div className="mt-0.5 text-sm text-white/80">Problem breakdown</div>
                            </div>
                            <a href={profile.social.leetcode} target="_blank" rel="noreferrer" className="text-xs text-white/50 hover:text-white/80 underline underline-offset-2">View Profile →</a>
                        </div>
                        <div className="flex items-center gap-4">
                            <div
                                className="relative h-20 w-20 shrink-0 rounded-full"
                                style={{
                                    background: lc
                                        ? `conic-gradient(#34d399 ${(lc.easySolved / Math.max(1, lc.totalSolved)) * 100}%, #fbbf24 0 ${((lc.easySolved + lc.mediumSolved) / Math.max(1, lc.totalSolved)) * 100}%, #ef4444 0)`
                                        : 'rgba(255,255,255,0.08)',
                                }}
                            >
                                <div className="absolute inset-2 rounded-full bg-[#0a0a0a]" />
                                <div className="absolute inset-0 grid place-items-center">
                                    <div className="text-lg font-bold">{lc?.totalSolved ?? '—'}</div>
                                </div>
                            </div>
                            <div className="flex-1 space-y-2">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400" />Easy</span>
                                    <span className="tabular-nums">{lc?.easySolved ?? '—'}/{lc?.totalEasy ?? '—'}</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400" />Medium</span>
                                    <span className="tabular-nums">{lc?.mediumSolved ?? '—'}/{lc?.totalMedium ?? '—'}</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400" />Hard</span>
                                    <span className="tabular-nums">{lc?.hardSolved ?? '—'}/{lc?.totalHard ?? '—'}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-3 text-xs text-white/50">
                            <span>Ranking #{lc?.ranking?.toLocaleString() ?? '—'}</span>
                        </div>
                        {lcError && <div className="mt-3 text-xs text-red-300">{lcError}</div>}
                    </div>


                    {/* GitHub Stats Grid */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <div className="text-xs text-white/60">GitHub</div>
                                <div className="mt-0.5 text-sm text-white/80">Activity overview</div>
                            </div>
                            <a href={profile.social.github} target="_blank" rel="noreferrer" className="text-xs text-white/50 hover:text-white/80 underline underline-offset-2">View Profile →</a>
                        </div>
                        <div className="space-y-2.5">
                            <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                                <span className="text-sm text-white/70">Repositories</span>
                                <span className="text-lg font-semibold tabular-nums">{loading ? '—' : <AnimatedNumber value={data?.publicRepos ?? 0} />}</span>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                                <span className="text-sm text-white/70">Stars Earned</span>
                                <span className="text-lg font-semibold tabular-nums text-amber-300">{loading ? '—' : <AnimatedNumber value={data?.totalStars ?? 0} />}</span>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                                <span className="text-sm text-white/70">Recent Commits</span>
                                <span className="text-lg font-semibold tabular-nums text-emerald-400">{loading ? '—' : <AnimatedNumber value={data?.recentPushes ?? 0} />}</span>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                                <span className="text-sm text-white/70">Followers</span>
                                <span className="text-lg font-semibold tabular-nums">{loading ? '—' : <AnimatedNumber value={data?.followers ?? 0} />}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Row 4: Top Repos + 2025 Recap + LinkedIn */}
                <div className="mt-6 grid gap-4 lg:grid-cols-3">
                    {/* Top Repositories */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <div className="text-xs text-white/60">Top Repositories</div>
                                <div className="mt-0.5 text-sm text-white/80">By stars</div>
                            </div>
                            {ghHandle && (
                                <a href={`https://github.com/${ghHandle}?tab=repositories`} target="_blank" rel="noreferrer" className="text-xs text-white/50 hover:text-white/80 underline underline-offset-2">All →</a>
                            )}
                        </div>
                        <div className="space-y-2">
                            {data?.topRepos?.map((r) => (
                                <a key={r.name} href={r.html_url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 transition hover:bg-white/5">
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-medium">{r.name}</div>
                                        <div className="text-xs text-white/50">{r.language ?? '—'}</div>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-white/60">
                                        <span className="flex items-center gap-1"><Star className="h-3 w-3" />{r.stargazers}</span>
                                        <span className="flex items-center gap-1"><GitFork className="h-3 w-3" />{r.forks}</span>
                                    </div>
                                </a>
                            ))}
                            {!data?.topRepos?.length && <div className="text-sm text-white/50">{loading ? 'Loading…' : 'No repos'}</div>}
                        </div>
                    </div>

                                        {/* Recent Contests */}
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <div className="text-xs text-white/60">Recent Contests</div>
                                <div className="mt-0.5 text-sm text-white/80">Performance</div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            {lcContest?.recentContests?.slice(0, 3).map((c, i) => (
                                <div key={i} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                                    <div className="min-w-0">
                                        <div className="truncate text-xs font-medium">{c.title}</div>
                                        <div className="text-[10px] text-white/50">Solved {c.problemsSolved}/{c.totalProblems}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-medium">#{c.ranking.toLocaleString()}</div>
                                        <div className={`text-[10px] tabular-nums ${c.ratingChange >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                            {c.ratingChange >= 0 ? '+' : ''}{c.ratingChange}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {!lcContest?.recentContests?.length && <div className="text-sm text-white/50">Loading...</div>}
                        </div>
                    </div>

                    {/* LinkedIn Featured */}
                    <a
                        href="https://www.linkedin.com/posts/vansh1505_iccsai-webwars-ieeegusb-activity-7356965081001218051-e9D7"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group relative overflow-hidden rounded-2xl border border-[#0A66C2]/20 bg-gradient-to-br from-[#0A66C2]/10 via-transparent to-transparent p-4 transition hover:border-[#0A66C2]/30"
                    >
                        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#0A66C2]/20 blur-2xl" aria-hidden />
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                                <span className="text-xs text-white/60">Featured Post</span>
                            </div>
                            <span className="text-xs text-white/50 group-hover:text-white/70">View Post→</span>
                        </div>
                        <div className="overflow-hidden rounded-xl border border-white/10">
                            <img
                                src="linkedin_top.jpeg"
                                alt="LinkedIn post"
                                className="aspect-video w-full object-cover"
                                loading="lazy"
                            />
                        </div>
                        <div className="mt-3">
                            <div className="text-sm font-medium">🥈 Team Renderix - 2nd Place at WebWars!</div>
                            <div className="mt-1 text-xs text-white/50">Building at speed with quality</div>
                        </div>
                    </a>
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
