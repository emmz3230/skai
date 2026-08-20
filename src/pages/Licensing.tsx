import React from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon, MinusIcon } from 'lucide-react';
import { licenses } from '../data/licenses';
import { PREVIEW_SECONDS } from '../data/beats';
import { formatPrice } from '../utils/currency';

const rows: {label: string;values: (string | boolean)[];}[] = [
{ label: 'PRICE', values: [formatPrice(29.99), formatPrice(49.99), formatPrice(149.99)] },
{ label: `${PREVIEW_SECONDS}s FREE DEMO`, values: [true, true, true] },
{ label: 'MP3 320KBPS', values: [true, true, true] },
{ label: 'WAV 24-BIT', values: [false, true, true] },
{ label: 'TRACKOUT STEMS', values: [false, false, true] },
{ label: 'AUDIO STREAMS', values: ['100,000', '500,000', 'UNLIMITED'] },
{ label: 'MUSIC VIDEOS', values: ['1', '3', 'UNLIMITED'] },
{ label: 'RADIO / BROADCAST', values: [false, '2 STATIONS', true] },
{ label: 'MONETISATION', values: [false, true, true] },
{ label: 'PAID PERFORMANCES', values: [false, false, true] }];


const faqs = [
{
  question: 'DO I NEED TO CREDIT STRA?',
  answer: 'Yes on every lease. Credit as "prod. by Stra" in the title or description.'
},
{
  question: 'HOW LONG IS THE FREE DEMO?',
  answer: `Every beat streams a ${PREVIEW_SECONDS}-second demo on the site. Licensing unlocks the full untagged master.`
},
{
  question: 'WHEN DO I GET MY FILES?',
  answer: 'Immediately after payment. Download links plus a signed licence PDF land in your inbox.'
},
{
  question: 'CAN I UPGRADE LATER?',
  answer: 'Any licence can be upgraded and you only pay the difference between the two tiers.'
}];


export function Licensing() {
  return (
    <main className="w-full bg-white pb-24">
      <section className="border-b border-line bg-haze">
        <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-8">
          <p className="font-mono text-[11px] tracking-[0.25em] text-neutral-500">LICENSING</p>
          <h1 className="mt-4 font-dot text-4xl tracking-[0.08em] md:text-6xl">PICK YOUR RIGHTS</h1>
          <p className="mt-5 max-w-[52ch] font-sans text-sm leading-relaxed text-neutral-600">
            Three tiers, one page, no legalese. Every licence is delivered as a signed PDF alongside
            the untagged files.
          </p>
        </div>
      </section>

      <section aria-label="Licence comparison" className="mx-auto max-w-[1440px] px-4 py-12 md:px-8">
        <div className="hide-scrollbar overflow-x-auto border border-line">
          <table className="w-full min-w-[680px] border-collapse">
            <caption className="sr-only">Comparison of Stra beat licence tiers</caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="border-b border-r border-line p-4 text-left font-mono text-[10px] tracking-[0.2em] text-neutral-400">
                  
                  TERMS
                </th>
                {licenses.map((license) =>
                <th
                  key={license.tier}
                  scope="col"
                  className="border-b border-r border-line p-4 text-left font-dot text-xl tracking-[0.1em] last:border-r-0">
                  
                    {license.name}
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) =>
              <tr key={row.label}>
                  <th
                  scope="row"
                  className="border-b border-r border-line p-4 text-left font-mono text-[11px] tracking-[0.15em] text-neutral-500">
                  
                    {row.label}
                  </th>
                  {row.values.map((value, index) =>
                <td
                  key={`${row.label}-${index}`}
                  className="border-b border-r border-line p-4 font-mono text-[11px] tracking-[0.12em] last:border-r-0">
                  
                      {typeof value === 'boolean' ?
                  value ?
                  <CheckIcon className="h-4 w-4 text-signal" aria-label="Included" /> :

                  <MinusIcon className="h-4 w-4 text-neutral-300" aria-label="Not included" /> :


                  value
                  }
                    </td>
                )}
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-y border-line bg-haze">
        <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8">
          <h2 id="faq-title" className="font-dot text-2xl tracking-[0.15em] md:text-4xl">
            QUESTIONS
          </h2>
          <dl className="mt-8 border-t border-line">
            {faqs.map((faq) =>
            <div key={faq.question} className="grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_1.4fr]">
                <dt className="font-mono text-[11px] tracking-[0.15em]">{faq.question}</dt>
                <dd className="font-sans text-sm leading-relaxed text-neutral-600">{faq.answer}</dd>
              </div>
            )}
          </dl>
          <Link
            to="/beats"
            className="mt-8 inline-block bg-black px-6 py-4 font-mono text-[11px] tracking-[0.2em] text-white hover:bg-signal">
            
            BROWSE THE CATALOGUE →
          </Link>
        </div>
      </section>
    </main>);

}