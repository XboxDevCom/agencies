import React, { useMemo } from 'react';
import { Creator, FilterOptions } from '../types/Creator';
import { useTranslation } from '../i18n/I18nProvider';
import { useDirectoryCopy } from '../i18n/directory';
import { getUniqueFilterOptions } from '../utils';
interface Props { data: Creator[]; filters: FilterOptions; onFilterChange: (filters: Partial<FilterOptions>) => void; onReset: () => void; }
export default function SearchAndFilter({ data, filters, onFilterChange, onReset }: Props) {
  const { t } = useTranslation();
  const c = useDirectoryCopy();
  const options = useMemo(() => getUniqueFilterOptions(data), [data]);
  const statuses: [string, string][] = [['active', t('agency.status.active')], ['inactive', t('agency.status.inactive')], ['unknown', c.unknown]];
  const select = (field: keyof FilterOptions, label: string, values: [string, string][]) => <div className="filter-field"><label htmlFor={`filter-${field}`}>{label}</label><select id={`filter-${field}`} value={filters[field] || ''} onChange={e => onFilterChange({ [field]: e.target.value })}><option value="">{c.all}</option>{values.map(([value, title]) => <option key={value} value={value}>{title}</option>)}</select></div>;
  return <div className="filter-content"><div className="filter-title"><h2>{t('filters.title')}</h2><button onClick={onReset} className="text-button">{t('common.reset')}</button></div><div className="primary-filters">
    {select('focus', t('filters.focus'), options.focus.map(x => [x, x]))}
    {select('platform', t('filters.platform'), options.platforms.map(x => [x, x]))}
    {select('country', c.country, [['DE', 'Deutschland'], ['AT', 'Österreich'], ['CH', 'Schweiz'], ['International', 'International'], ['unknown', c.unknown]])}
    {select('status', t('filters.status'), statuses.filter(([value]) => data.some(agency => agency.status === value)))}
  </div></div>;
}
