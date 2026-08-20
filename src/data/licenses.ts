import { License } from '../types/beat';

export const licenses: License[] = [
{
  tier: 'MP3',
  name: 'MP3 LEASE',
  price: 29.99,
  blurb: 'Untagged MP3 for demos, mixtapes and streaming releases.',
  features: [
  'MP3 320KBPS FILE',
  '100,000 AUDIO STREAMS',
  '1 MUSIC VIDEO',
  'NON-PROFIT PERFORMANCES',
  'CREDIT: PROD. BY SKAI']

},
{
  tier: 'WAV',
  name: 'WAV LEASE',
  price: 49.99,
  blurb: 'Mix-ready WAV master with expanded commercial rights.',
  features: [
  'WAV 24-BIT + MP3 320KBPS',
  '500,000 AUDIO STREAMS',
  '3 MUSIC VIDEOS',
  'RADIO PLAY — 2 STATIONS',
  'MONETISATION ALLOWED']

},
{
  tier: 'UNLIMITED',
  name: 'UNLIMITED LEASE',
  price: 149.99,
  blurb: 'Full trackout with broadcast rights and no stream caps.',
  features: [
  'WAV + MP3 + TRACKOUT STEMS',
  'UNLIMITED AUDIO STREAMS',
  'UNLIMITED MUSIC VIDEOS',
  'BROADCAST / TV RIGHTS',
  'PAID PERFORMANCES']

}];


export function licenseByTier(tier: License['tier']): License {
  return licenses.find((license) => license.tier === tier) ?? licenses[0];
}