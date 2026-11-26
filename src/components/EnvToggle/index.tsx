import React from 'react';
import clsx from 'clsx';
import {setTopshipEnv, useTopshipEnv, type TopshipEnv} from '@site/src/utils/topshipEnv';
import styles from './styles.module.css';

const OPTIONS: {value: TopshipEnv; label: string}[] = [
  {value: 'sandbox', label: 'Sandbox'},
  {value: 'live', label: 'Live'},
];

type Props = {
  mobile?: boolean;
  className?: string;
};

/** Navbar switch between the sandbox and live API base URLs. */
export default function EnvToggle({mobile, className}: Props): React.ReactElement {
  const env = useTopshipEnv();

  return (
    <div
      role="radiogroup"
      aria-label="API environment"
      title="Switch the base URL used in code samples and endpoint tables"
      className={clsx(styles.toggle, mobile && styles.mobile, className)}>
      {OPTIONS.map((option) => {
        const selected = env === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            className={clsx(
              styles.option,
              selected && styles.selected,
              selected && option.value === 'live' && styles.live,
            )}
            onClick={() => setTopshipEnv(option.value)}>
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

