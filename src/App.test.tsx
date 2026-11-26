// @vitest-environment jsdom
/* Smoke test: the real app renders and the main journey works end to end. */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { SlateProvider } from './state/SlateProvider';

const renderApp = () => render(<SlateProvider><App /></SlateProvider>);

/* First run shows the welcome dialog over the empty This week screen, and both offer
   "Explore with sample data". Query inside the dialog so each match is unique. */
const welcome = () => within(screen.getByRole('dialog', { name: 'Welcome' }));
const exploreSample = () => fireEvent.click(welcome().getByRole('button', { name: 'Explore with sample data' }));

describe('App', () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it('first run shows the welcome, then the sample caseload', () => {
    renderApp();
    expect(welcome().getByRole('heading', { name: 'Welcome to Slate.' })).toBeTruthy();

    exploreSample();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/clients need you this week/);
    expect(screen.getByText('Grace P.')).toBeTruthy();
  });

  it('navigates between screens', () => {
    renderApp();
    exploreSample();
    fireEvent.click(screen.getAllByRole('button', { name: /Forecast/ })[0]);
    expect(screen.getByRole('heading', { name: 'Forecast' })).toBeTruthy();
  });

  it('saves to this device and reloads', () => {
    const first = renderApp();
    exploreSample();
    first.unmount();
    renderApp();
    expect(screen.getByText('Grace P.')).toBeTruthy();
  });
});
