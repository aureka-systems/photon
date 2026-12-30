import * as React from 'react';
import { Link, Text } from 'react-email';
import { brand } from 'src/branding.js';

export const ImmichFooter = () => (
  <Text className="text-center text-sm text-immich-footer">
    <Link href={brand.homeUrl}>{brand.name}</Link> is based on{' '}
    <Link href={brand.upstreamUrl}>{brand.upstreamName}</Link> and available under the GNU AGPL v3 license.{' '}
    <Link href={brand.sourceUrl}>Source code</Link>
  </Text>
);
