import { formatSol } from '@stakeward/core';
import { cn } from 'cn';
import { CircleCheckIcon, ExternalLinkIcon, FlagIcon, KeyRoundIcon, ShieldCheckIcon, TriangleAlertIcon, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { Page } from '@/components/layout/Page';
import { ActionBar } from '@/components/product/action-bar';
import { AddressText } from '@/components/product/address-text';
import { SolAmount } from '@/components/product/sol-amount';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { explorerUrl } from '@/config';
import { formatDate, t } from '@/i18n';
import { CHALLENGE_RESULT as RESULT } from './result.ts';

/**
 * /challenge (DECISIONS.md D133, D154, D158): the record of the finished "Try to steal it" challenge. The main key of
 * a locked stake account on mainnet was public here; no one took the stake, and the owner moved it out with Rescue
 * and withdrew it. The page reads nothing from the network: the outcome is final, and every figure links to its
 * transaction on mainnet, whichever cluster this build is for.
 */

/** A framed block of the page: an icon in a tinted circle, a heading, then its content. */
function Panel({ icon: Icon, tone, title, children }: { icon: LucideIcon; tone: 'success' | 'neutral'; title: string; children: ReactNode }) {
  const circle = { success: 'bg-success-soft text-success', neutral: 'bg-subtle text-muted' }[tone];
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 sm:p-6">
      <h2 className="flex items-center gap-3 text-lg font-semibold">
        <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-full', circle)}>
          <Icon aria-hidden="true" className="size-5" />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** One figure of the hero: a label over a large value. */
function Figure({ label, lamports, className }: { label: string; lamports: bigint; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-0.5 border-t border-on-inverse/30 pt-2 sm:gap-1 sm:pt-3', className)}>
      <dt className="text-sm opacity-80">{label}</dt>
      <dd className="font-display text-2xl tabular-nums sm:text-3xl">
        <SolAmount lamports={lamports} />
      </dd>
    </div>
  );
}

/** One dated step of how the challenge went, with its transaction on mainnet when it has one. */
function Event({ at, tx, children }: { at: bigint; tx?: string; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-1 border-l-2 border-border pl-4">
      <p className="text-sm font-semibold tabular-nums">{formatDate(at)}</p>
      <p className="text-base text-pretty">{children}</p>
      {tx === undefined ? null : (
        <a
          href={explorerUrl('tx', tx, 'mainnet')}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-1 text-sm text-primary underline underline-offset-2"
        >
          {t('challenge.events.transaction')}
          <ExternalLinkIcon aria-hidden="true" className="size-3.5" />
        </a>
      )}
    </li>
  );
}

export default function ChallengePage() {
  const started = formatDate(RESULT.startedAt) ?? '';
  const rescued = formatDate(RESULT.rescuedAt) ?? '';
  return (
    <Page width="flow">
      <section
        aria-labelledby="challenge-title"
        data-slot="challenge-hero"
        className="flex flex-col gap-6 rounded-lg border-t-4 border-primary bg-inverse bg-blueprint-inverse p-5 text-on-inverse sm:p-8"
      >
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-on-inverse/40 px-2 py-0.5 font-display text-xs font-medium">
            <CircleCheckIcon aria-hidden="true" className="size-3.5" />
            {t('challenge.finished')}
          </p>
          <h1 id="challenge-title" className="font-display text-3xl text-balance sm:text-4xl">
            {t('challenge.title')}
          </h1>
          <p className="max-w-prose text-base text-pretty opacity-90 sm:text-lg">{t('challenge.intro', { start: started, end: rescued })}</p>
        </div>
        <div className="flex flex-col gap-2">
          <dl aria-label={t('challenge.figures.label')} className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {/* The outcome first, on a row of its own: a full SOL amount fills half the band, so three columns collide. */}
            <Figure label={t('challenge.figures.taken')} lamports={0n} className="sm:col-span-2" />
            <Figure label={t('challenge.figures.start')} lamports={RESULT.startLamports} />
            <Figure label={t('challenge.figures.withdrawn')} lamports={RESULT.withdrawnLamports} />
          </dl>
          <p className="text-sm text-pretty opacity-80">
            {t('challenge.figures.rewards', { rewards: formatSol(RESULT.withdrawnLamports - RESULT.startLamports) })}
          </p>
        </div>
      </section>

      <Panel icon={KeyRoundIcon} tone="neutral" title={t('challenge.was.title')}>
        <p className="text-base text-pretty">{t('challenge.was.key')}</p>
        <p className="text-base text-pretty">{t('challenge.was.lock', { until: formatDate(RESULT.lockUntil) ?? '' })}</p>
        <p className="text-base text-pretty">{t('challenge.was.counter')}</p>
      </Panel>

      <Panel icon={FlagIcon} tone="success" title={t('challenge.events.title')}>
        <ol className="flex flex-col gap-5">
          <Event at={RESULT.startedAt}>{t('challenge.events.start', { amount: formatSol(RESULT.startLamports) })}</Event>
          <Event at={RESULT.rescuedAt} tx={RESULT.rescueTx}>
            {t('challenge.events.rescue')}
          </Event>
          <Event at={RESULT.withdrawnAt} tx={RESULT.withdrawTx}>
            {t('challenge.events.withdraw', { amount: formatSol(RESULT.withdrawnLamports) })}
          </Event>
        </ol>
        <dl className="grid gap-3 border-t border-border pt-4 text-sm sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <dt className="text-muted">{t('challenge.stakeAccount')}</dt>
            <dd>
              <AddressText address={RESULT.stakeAccount} cluster="mainnet" />
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-muted">{t('challenge.mainKey')}</dt>
            <dd>
              <AddressText address={RESULT.mainKey} cluster="mainnet" />
            </dd>
          </div>
        </dl>
      </Panel>

      <Alert tone="success">
        <ShieldCheckIcon aria-hidden="true" />
        <AlertDescription className="text-foreground">{t('challenge.why')}</AlertDescription>
      </Alert>

      <p data-slot="never-send" className="flex items-start gap-2 text-sm font-medium text-pretty text-danger">
        <TriangleAlertIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {t('challenge.neverSend')}
      </p>

      <ActionBar
        primary={
          <Button asChild>
            <Link href="/app">{t('challenge.checkYours')}</Link>
          </Button>
        }
        secondary={
          <Button asChild variant="ghost">
            <Link href="/demo">{t('challenge.demo')}</Link>
          </Button>
        }
      />
    </Page>
  );
}
