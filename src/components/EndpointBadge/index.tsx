import React from 'react';
import clsx from 'clsx';
import {BASE_URLS, useTopshipEnv} from '@site/src/utils/topshipEnv';
import styles from './styles.module.css';

type Props = {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  auth?: string;
};

/**
 * Displays a styled endpoint banner with an HTTP method badge, live/sandbox URL, and auth pill.
 */
export default function EndpointBadge({
  method,
  path,
  auth = 'Bearer token',
}: Props): React.ReactElement {
  const env = useTopshipEnv();
  const fullUrl = BASE_URLS[env] + path;

  return (
    <div className={styles.banner}>
      <div className={styles.endpointRow}>
        <span
          className={clsx(
            styles.method,
            method === 'GET' && styles.get,
            method === 'POST' && styles.post,
          )}>
          {method}
        </span>
        <code className={styles.url}>{fullUrl}</code>
      </div>
      <div className={styles.metaRow}>
        <span className={styles.metaLabel}>Environment:</span>
        <span className={clsx(styles.envChip, env === 'live' ? styles.envLive : styles.envSandbox)}>
          {env === 'live' ? 'Live' : 'Sandbox'}
        </span>
        <span className={styles.metaDivider} aria-hidden="true">•</span>
        <span className={styles.metaLabel}>Auth:</span>
        <code className={styles.authCode}>Authorization: {auth}</code>
      </div>
    </div>
  );
}

