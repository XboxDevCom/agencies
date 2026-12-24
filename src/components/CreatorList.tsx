import React, { useState } from 'react';
import { Creator } from '../types/Creator';
import { useTranslation } from '../i18n/I18nProvider';
import { useDirectoryCopy } from '../i18n/directory';
import AgencyModal from './AgencyModal';
const placeOf = (a: Creator) => a.location || (a.country && a.country !== 'unknown' ? a.country : '');
export default function CreatorList({ creators }: { creators: Creator[] }) {
  const [selected, setSelected] = useState<Creator | null>(null);
  const { t } = useTranslation();
  const c = useDirectoryCopy();
  return <><div className="agency-list" id="results-table"><div className="list-head" aria-hidden="true"><span>{t('table.agency')}</span><span>{t('table.focus')}</span><span>{c.profile}</span></div><ul>{creators.map((a, i) => <li className="agency-row" key={a.agency}><div className="agency-identity"><span className={`agency-monogram tone-${i % 4}`} aria-hidden="true">{a.agency.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 2).toUpperCase()}</span><div><h3><button onClick={() => setSelected(a)}>{a.agency}</button></h3>{(placeOf(a) || a.status === 'inactive') && <p>{placeOf(a)}{a.status === 'inactive' && <span className="inactive-label">{placeOf(a) && ' · '}{t('agency.status.inactive')}</span>}</p>}<span className={`review-label ${a.checked_at && a.source_urls?.length ? 'reviewed' : ''}`}>{a.checked_at && a.source_urls?.length ? c.reviewed : c.unverified}</span></div></div><div className="agency-focus">{a.focus.length > 0 && <div className="focus-tags">{a.focus.slice(0, 3).map(f => <span key={f} className="tag">{f}</span>)}</div>}{a.platforms.length > 0 && <p className="platform-list">{t('table.platforms')}: {a.platforms.join(' · ')}</p>}</div><button className="profile-button" onClick={() => setSelected(a)} aria-label={`${c.profile}: ${a.agency}`}><span>{c.profile}</span><span aria-hidden="true">↗</span></button></li>)}</ul></div><AgencyModal agency={selected} onClose={() => setSelected(null)} /></>;
}
