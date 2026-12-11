// Matcher types for this tsconfig (src/test/setup.ts registers them at run time).
import '@testing-library/jest-dom/vitest';
import { getBase58Decoder } from '@solana/kit';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Router } from 'wouter';
import { memoryLocation } from 'wouter/memory-location';
import ChallengePage from '@/pages/challenge/ChallengePage';
import { CHALLENGE_RESULT } from '@/pages/challenge/result';

// /challenge (D158): the record of the finished challenge. The page reads nothing from the chain, so it renders with
// no ports. Tests run as the devnet build; every link must still open mainnet. The published key comes from GET
// /api/challenge on the mainnet build only: `withKey` stands for that build here.

// 64 bytes shaped like a keypair file; not a real key.
const SECRET = getBase58Decoder().decode(Uint8Array.from({ length: 64 }, (_, i) => i + 1));

function renderPage(props: { withKey?: boolean; load?: () => Promise<string> } = {}) {
  const location = memoryLocation({ path: '/challenge', record: true });
  render(
    <Router hook={location.hook} searchHook={location.searchHook}>
      <ChallengePage load={() => Promise.resolve(SECRET)} {...props} />
    </Router>,
  );
}

const TITLE = 'The challenge is over. No one took the SOL.';
const hero = () => screen.getByRole('region', { name: TITLE });
/** The value under a label of the hero's figures. */
const figure = (label: string) => within(hero()).getByText(label, { selector: 'dt' }).nextElementSibling;

describe('/challenge after the challenge', () => {
  it('says the challenge is over, with what was staked, taken and withdrawn', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 1, name: TITLE })).toBeInTheDocument();
    expect(within(hero()).getByText('Finished · Solana mainnet')).toBeInTheDocument();
    expect(within(hero()).getByText(/^From 13 October 2026 to 28 October 2026 this page ran a public challenge\./)).toBeInTheDocument();
    expect(figure('In the stake account at the start')).toHaveTextContent('1.01027876 SOL');
    expect(figure('Taken by anyone else')).toHaveTextContent('0 SOL');
    expect(figure('Withdrawn by us at the end')).toHaveTextContent('1.012233898 SOL');
    expect(within(hero()).getByText('The extra 0.001955138 SOL is staking rewards.')).toBeInTheDocument();
  });

  it('tells what the page was and how the challenge went, each step with its mainnet transaction', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 2, name: 'What was on this page' })).toBeInTheDocument();
    expect(screen.getByText(/^The stake was locked until 14 April 2027\./)).toBeInTheDocument();
    const events = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(events.map((event) => event.firstElementChild?.textContent)).toEqual(['13 October 2026', '28 October 2026', '4 November 2026']);
    expect(events[1]).toHaveTextContent(/^28 October 2026We ended the challenge with Rescue/);
    expect(events[2]).toHaveTextContent('The second key removed the lock, and the new wallet withdrew 1.012233898 SOL.');
    // Mainnet links in the devnet build too: no ?cluster=devnet.
    expect(screen.getAllByRole('link', { name: 'Transaction in Solana Explorer' }).map((link) => link.getAttribute('href'))).toEqual([
      `https://explorer.solana.com/tx/${CHALLENGE_RESULT.rescueTx}`,
      `https://explorer.solana.com/tx/${CHALLENGE_RESULT.withdrawTx}`,
    ]);
  });

  it('shows the published key to copy, the address it gives, and nothing to try', async () => {
    const user = userEvent.setup();
    renderPage({ withKey: true });
    expect(screen.getByRole('heading', { level: 2, name: 'The published key' })).toBeInTheDocument();
    expect(screen.getByText(/^The key is still here, so you can check all of this yourself\. It controls nothing now\./)).toBeInTheDocument();
    expect(await screen.findByText(SECRET)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Copy key' }));
    expect(await navigator.clipboard.readText()).toBe(SECRET);
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
    expect(screen.getByText(CHALLENGE_RESULT.mainKey)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Try to steal it here' })).toBeNull();
    expect(screen.getByText(/^Never send SOL or any other token to the published main key's address\./)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Check your own stake' })).toHaveAttribute('href', '/app');
    expect(screen.getByRole('link', { name: 'Watch the demo' })).toHaveAttribute('href', '/demo');
  });

  it('says why the key failed to load and loads it again on retry', async () => {
    const load = vi.fn<() => Promise<string>>().mockRejectedValueOnce(new Error('HTTP 503')).mockResolvedValue(SECRET);
    const user = userEvent.setup();
    renderPage({ withKey: true, load });
    expect(await screen.findByText('Could not load the key')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /try again/i }));
    expect(await screen.findByText(SECRET)).toBeInTheDocument();
    expect(load).toHaveBeenCalledTimes(2);
  });

  it('on the devnet build loads no key and points to the mainnet page, which has it', () => {
    const load = vi.fn<() => Promise<string>>();
    renderPage({ load });
    expect(load).not.toHaveBeenCalled();
    expect(document.querySelector('[data-slot="challenge-key"]')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Copy key' })).toBeNull();
    expect(screen.getByRole('link', { name: 'https://stakeward.com/challenge' })).toHaveAttribute('href', 'https://stakeward.com/challenge');
    expect(screen.getByText(CHALLENGE_RESULT.mainKey)).toBeInTheDocument();
  });
});
