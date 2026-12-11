// Matcher types for this tsconfig (src/test/setup.ts registers them at run time).
import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Router } from 'wouter';
import { memoryLocation } from 'wouter/memory-location';
import ChallengePage from '@/pages/challenge/ChallengePage';
import { CHALLENGE_RESULT } from '@/pages/challenge/result';

// /challenge (D158): the record of the finished challenge. The page reads nothing from the network and loads no key,
// so it renders with no ports. Tests run as the devnet build; every link must still open mainnet.

function renderPage() {
  const location = memoryLocation({ path: '/challenge', record: true });
  render(
    <Router hook={location.hook} searchHook={location.searchHook}>
      <ChallengePage />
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

  it('shows no key and nothing to try, warns off the public address, and leads to the visitor’s own stake', () => {
    renderPage();
    expect(document.querySelector('[data-slot="challenge-key"]')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Copy key' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Try to steal it here' })).toBeNull();
    expect(screen.getByText(/^Never send SOL or any other token to the published main key's address\./)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Check your own stake' })).toHaveAttribute('href', '/app');
    expect(screen.getByRole('link', { name: 'Watch the demo' })).toHaveAttribute('href', '/demo');
  });
});
