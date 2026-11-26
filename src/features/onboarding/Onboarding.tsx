import { useState } from 'react';
import { cx } from '../../lib/cx';
import { useSlate } from '../../state/SlateProvider';
import { Button } from '../../ui/Button';
import { Mark } from '../../ui/Mark';
import styles from '../shared/Overlay.module.css';

const STEPS = [
  { title: 'Add your clients', text: 'Frequency, block start and length. Slate works out sessions left, when each block ends, and how much of a slot each client uses.' },
  { title: 'Run the weekly review', text: "A short guided routine shows who's finishing, who to chase and which slots have freed, with one click to act." },
  { title: 'It stays on your device', text: 'No account, no cloud, nothing sent anywhere. Back up any time from the Backup screen.' },
];

/** First-run welcome. Licensed users also choose whether Slate asks for a PIN; trial users never do. */
export function Onboarding() {
  const { state, act } = useSlate();
  const trial = state.licence === 'trial';
  const [usePin, setUsePin] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const finishThen = (next?: () => void) => async () => {
    if (!trial && usePin) {
      const problem = await act.setPin(pin);
      if (problem) { setError(problem); return; }
    }
    act.finishOnboarding();
    next?.();
  };

  return (
    <div className={cx(styles.overlay, styles.onboarding)} role="dialog" aria-modal="true" aria-label="Welcome">
      <div className={styles.centered}>
        <Mark size={44} />
        <div>
          <h1 className={styles.hero}>Welcome to Slate.</h1>
          <p className={styles.heroLead}>
            Get your caseload out of your head and onto one page. Add your clients once; after that, a few minutes a week tells you what needs deciding and whether you can take someone new.
          </p>
        </div>
        <div className={styles.steps}>
          {STEPS.map((s) => (
            <div key={s.title} className={styles.step}>
              <div className={styles.stepTitle}>{s.title}</div>
              <p className={styles.stepText}>{s.text}</p>
            </div>
          ))}
        </div>

        {!trial && (
          <fieldset className={styles.pinChoice}>
            <legend className={styles.stepTitle}>Ask for a PIN when Slate opens?</legend>
            <p className={styles.stepText}>A privacy screen for shared or unattended devices. You can change it any time in Settings.</p>
            <div className={styles.choices}>
              <label className={styles.choice}>
                <input type="radio" name="pin-choice" checked={!usePin} onChange={() => { setUsePin(false); setError(''); }} />
                No PIN
              </label>
              <label className={styles.choice}>
                <input type="radio" name="pin-choice" checked={usePin} onChange={() => setUsePin(true)} />
                Use a PIN
              </label>
              {usePin && (
                <input
                  className={styles.pinInput}
                  value={pin}
                  onChange={(e) => { setPin(e.target.value); setError(''); }}
                  type="password"
                  inputMode="numeric"
                  autoComplete="new-password"
                  placeholder="At least 4 digits"
                  aria-label="New PIN"
                  autoFocus
                />
              )}
            </div>
            {error && <p className={styles.error} role="alert">{error}</p>}
          </fieldset>
        )}

        {trial ? (
          <div className={styles.actions}>
            <Button size="lg" variant="primary" onClick={finishThen(act.seedSample)}>Explore with sample data</Button>
            <Button size="lg" onClick={finishThen(act.openLicence)}>Buy or enter a licence key</Button>
          </div>
        ) : (
          <div className={styles.actions}>
            <Button size="lg" variant="primary" onClick={finishThen(() => act.openClient(null))}>Add my first client</Button>
            <Button size="lg" onClick={finishThen(act.seedSample)}>Explore with sample data</Button>
            <Button size="lg" variant="link" onClick={finishThen()}>I'll look around</Button>
          </div>
        )}
      </div>
    </div>
  );
}
