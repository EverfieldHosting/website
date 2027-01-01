import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, LogOut, RefreshCw } from 'lucide-react';
import { apiGet, apiPost, loginUrl } from '../api';
import useAuth from '../hooks/useAuth';
import { LINKS } from '../config';
import DiscordIcon from './icons/DiscordIcon';

function avatarUrl(user) {
  if (!user || !user.avatar) return null;
  return `https://cdn.discordapp.com/avatars/${user.discord_id}/${user.avatar}.png?size=64`;
}

export default function Dashboard() {
  const { status, user, logout } = useAuth();
  const [plans, setPlans] = useState([]);
  const [server, setServer] = useState(undefined); // undefined = loading, null = none
  const [nodeStatus, setNodeStatus] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedEgg, setSelectedEgg] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null); // { type: 'ok' | 'error', text }
  const [panelAccount, setPanelAccount] = useState(null); // one-time panel credentials

  const showError = useCallback((e) => {
    setNotice({ type: 'error', text: e && e.message ? e.message : 'Something went wrong.' });
  }, []);

  // Public: plans (works logged out too so users can browse before signing in)
  useEffect(() => {
    apiGet('/v1/hosting/plans')
      .then((d) => {
        setPlans(d.plans || []);
        if (d.plans && d.plans.length) setSelectedPlan(d.plans[0]);
      })
      .catch(() => setPlans([]));
  }, []);

  const refreshServer = useCallback(async () => {
    try {
      const d = await apiGet('/v1/hosting/server');
      setServer(d.server || null);
    } catch (e) {
      if (e.status === 404) setServer(null);
      else setServer(null);
    }
  }, []);

  useEffect(() => {
    if (status !== 'authenticated') return;
    refreshServer();
    apiGet('/v1/hosting/status')
      .then((d) => setNodeStatus(d))
      .catch(() => setNodeStatus(null));
  }, [status, refreshServer]);

  // Keep egg selection valid when the plan changes
  useEffect(() => {
    if (selectedPlan && (!selectedEgg || !selectedPlan.eggs.some((e) => e.egg_id === selectedEgg.egg_id))) {
      setSelectedEgg(selectedPlan.eggs[0] || null);
    }
  }, [selectedPlan, selectedEgg]);

  const provision = async () => {
    if (!selectedPlan || !selectedEgg) return;
    setBusy(true);
    setNotice(null);
    try {
      const d = await apiPost('/v1/hosting/provision', {
        plan_id: selectedPlan.id,
        egg_id: selectedEgg.egg_id,
      });
      if (d && d.panel_account) setPanelAccount(d.panel_account);
      setNotice({ type: 'ok', text: (d && d.message) || 'Provisioning started.' });
      await refreshServer();
    } catch (e) {
      if (e.status === 401) {
        window.location.href = loginUrl();
        return;
      }
      if (e.data && e.data.panel_account) setPanelAccount(e.data.panel_account);
      showError(e);
    } finally {
      setBusy(false);
    }
  };

  const statusChip = (s) => {
    const map = {
      active: 'bg-[#9be36f]/15 text-[#9be36f] border-[#9be36f]/30',
      provisioning: 'bg-amber-400/10 text-amber-300 border-amber-300/30',
      suspended: 'bg-red-400/10 text-red-300 border-red-300/30',
      failed: 'bg-red-400/10 text-red-300 border-red-300/30',
    };
    return map[s] || 'bg-white/10 text-white/70 border-white/20';
  };

  return (
    <div className="space-y-8 pb-16">
      {/* ---- Account card ---- */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
        {status === 'loading' && (
          <p className="text-sm text-white/60">Checking your session…</p>
        )}

        {status === 'anonymous' && (
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Sign in to get started</h2>
              <p className="mt-1 text-sm text-white/60">
                Use your Discord account. You need the Everfield role in our server.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <a
                href={loginUrl()}
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 text-sm font-semibold text-black shadow-[0_12px_32px_-12px_rgba(255,255,255,0.45)] transition-all hover:bg-white/90 active:scale-[0.98]"
              >
                <DiscordIcon className="h-4 w-4 text-black/70" />
                Continue with Discord
              </a>
              <p className="max-w-[19rem] text-[11px] leading-[1.55] text-white/45 sm:text-right">
                By continuing, you agree to Everfield&apos;s{' '}
                <Link
                  to="/terms"
                  className="text-white/70 underline decoration-white/25 underline-offset-2 transition-colors duration-200 hover:text-white"
                >
                  Terms of Service
                </Link>{' '}
                and acknowledge our{' '}
                <Link
                  to="/privacy"
                  className="text-white/70 underline decoration-white/25 underline-offset-2 transition-colors duration-200 hover:text-white"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        )}

        {status === 'authenticated' && user && (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              {avatarUrl(user) ? (
                <img
                  src={avatarUrl(user)}
                  alt=""
                  className="h-11 w-11 rounded-full border border-white/20"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-sm font-semibold">
                  {(user.username || '?').slice(0, 1).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-semibold text-white">{user.global_name || user.username}</p>
                <p className="text-xs text-white/50">@{user.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={LINKS.panel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-black/25 px-3.5 text-xs font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-white/[0.12]"
              >
                Open panel <ExternalLink size={13} />
              </a>
              <button
                type="button"
                onClick={logout}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-black/25 px-3.5 text-xs font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-white/[0.12]"
              >
                <LogOut size={13} /> Sign out
              </button>
            </div>
          </div>
        )}
      </section>

      {notice && (
        <div
          className={
            'rounded-xl border px-4 py-3 text-sm ' +
            (notice.type === 'ok'
              ? 'border-[#9be36f]/30 bg-[#9be36f]/10 text-[#9be36f]'
              : 'border-red-400/30 bg-red-400/10 text-red-200')
          }
          role="alert"
        >
          {notice.text}
        </div>
      )}

      {/* ---- Auto-created game panel account (credentials shown once) ---- */}
      {panelAccount && (
        <section className="rounded-2xl border border-[#9be36f]/30 bg-[#9be36f]/[0.06] p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-white">Your panel account</h2>
          <p className="mt-1 text-sm text-white/60">
            We created a game panel account for you. Save these details now — the password is shown only once.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3">
              <p className="text-xs text-white/50">Username</p>
              <p className="mt-1 break-all font-mono text-sm text-white">{panelAccount.username}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3">
              <p className="text-xs text-white/50">Password</p>
              <p className="mt-1 break-all font-mono text-sm text-white">{panelAccount.password}</p>
            </div>
          </div>
          <a
            href={panelAccount.login_url || LINKS.panel}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-black/25 px-4 text-sm font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-white/[0.12]"
          >
            Log in to panel <ArrowRight size={14} />
          </a>
        </section>
      )}

      {/* ---- Current server ---- */}
      {status === 'authenticated' && server !== undefined && (
        <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Your server</h2>
            <button
              type="button"
              onClick={refreshServer}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-black/25 px-3 text-xs text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.12]"
            >
              <RefreshCw size={13} /> Refresh
            </button>
          </div>

          {server ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 text-sm">
                <p className="text-white/50">Plan</p>
                <p className="font-medium text-white">{server.plan_name}</p>
                <p className="text-white/50">
                  {server.plan_limits?.memory_mb} MB RAM · {server.plan_limits?.cpu_percent}% CPU ·{' '}
                  {server.plan_limits?.disk_mb} MB disk
                </p>
              </div>
              <div className="space-y-1.5 text-sm">
                <p className="text-white/50">Status</p>
                <span
                  className={'inline-block rounded-full border px-3 py-1 text-xs font-medium ' + statusChip(server.status)}
                >
                  {server.status}
                </span>
                <p className="text-white/50">
                  {server.node_region === 'cl' ? 'Chile' : server.node_region === 'mx' ? 'Mexico' : server.node_region || '—'}
                  {server.allocation_port ? ` · port ${server.allocation_port}` : ''}
                </p>
              </div>
              {server.panel_url && (
                <a
                  href={server.panel_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-black/25 px-4 text-sm font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-white/[0.12] sm:col-span-2"
                >
                  Manage on panel <ArrowRight size={14} />
                </a>
              )}
            </div>
          ) : (
            <p className="text-sm text-white/60">
              You don&apos;t have a server yet. Pick a plan below to create one.
            </p>
          )}
        </section>
      )}

      {/* ---- Plans ---- */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-white">Plans</h2>
        {plans.length === 0 ? (
          <p className="text-sm text-white/60">Loading plans…</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {plans.map((plan) => {
              const active = selectedPlan && selectedPlan.id === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan)}
                  className={
                    'rounded-2xl border p-5 text-left transition-all ' +
                    (active
                      ? 'border-[#9be36f]/60 bg-[#9be36f]/[0.07]'
                      : 'border-white/10 bg-white/[0.04] hover:border-white/25')
                  }
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-white">{plan.name}</h3>
                    {active && (
                      <span className="rounded-full bg-[#9be36f]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#9be36f]">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-white/60">
                    {plan.limits.memory_mb} MB RAM · {plan.limits.cpu_percent}% CPU ·{' '}
                    {plan.limits.disk_mb} MB disk
                  </p>
                  <p className="mt-3 text-xs text-white/45">
                    {plan.eggs.map((e) => e.label).join(' · ')}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* ---- Egg picker + provision ---- */}
      {status === 'authenticated' && selectedPlan && (
        <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Create a server</h2>

          <div className="mb-5 flex flex-wrap gap-2">
            {selectedPlan.eggs.map((egg) => {
              const active = selectedEgg && selectedEgg.egg_id === egg.egg_id;
              return (
                <button
                  key={egg.egg_id}
                  type="button"
                  onClick={() => setSelectedEgg(egg)}
                  className={
                    'rounded-lg border px-3.5 py-2 text-sm transition-all ' +
                    (active
                      ? 'border-[#9be36f]/60 bg-[#9be36f]/10 text-[#9be36f]'
                      : 'border-white/15 bg-black/25 text-white/80 hover:border-white/30 hover:bg-white/[0.12]')
                  }
                >
                  {egg.label}
                </button>
              );
            })}
          </div>

          {server ? (
            <p className="text-sm text-white/60">
              You already have a server — one per account.
            </p>
          ) : (
            <button
              type="button"
              onClick={provision}
              disabled={busy || !selectedEgg}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-black shadow-[0_12px_32px_-12px_rgba(255,255,255,0.45)] transition-all hover:bg-white/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? 'Provisioning…' : 'Create server'}
              {!busy && <ArrowRight size={15} />}
            </button>
          )}

          {nodeStatus && (
            <p className="mt-4 text-xs text-white/45">
              Nodes:{' '}
              {Object.entries(nodeStatus.nodes || {})
                .map(([fqdn, s]) => `${fqdn} ${s.available ? 'available' : 'busy'}`)
                .join(' · ')}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
