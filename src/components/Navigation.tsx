import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation, SupportedLanguage } from '../i18n/I18nProvider';
export default function Navigation() {
  const { language, setLanguage, t } = useTranslation();
  return <header className="site-header"><div className="nav-inner"><Link to="/" className="brand" aria-label="DACH Agency Directory"><span className="brand-mark" aria-hidden="true">a<span>.</span></span><span>agency<span className="brand-sub">DIRECTORY BY XBOXDEV</span></span></Link><div className="language-control"><label className="sr-only" htmlFor="language">{t('language.switch', { language: t(`language.${language}`) })}</label><select id="language" value={language} onChange={e => setLanguage(e.target.value as SupportedLanguage)}><option value="de">Deutsch</option><option value="en">English</option><option value="fr">Français</option><option value="it">Italiano</option></select></div></div></header>;
}
