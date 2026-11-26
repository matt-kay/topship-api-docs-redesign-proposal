import React from 'react';
import {BASE_URLS, useTopshipEnv} from '@site/src/utils/topshipEnv';

type Props = {
  /** Path after the base URL, for example /api/get-shipment-rate */
  path: string;
};

/** An endpoint URL that follows the Sandbox/Live switch in the navbar. */
export default function EnvUrl({path}: Props): React.ReactElement {
  const env = useTopshipEnv();
  return <code>{BASE_URLS[env] + path}</code>;
}

