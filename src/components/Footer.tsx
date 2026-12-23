import React from 'react';
import { useDirectoryCopy } from '../i18n/directory';
export default function Footer() {
  const c = useDirectoryCopy();
  return <footer className="site-footer"><div><span className="footer-name">DACH AGENCY DIRECTORY</span><p><a href="https://xboxdev.com" target="_blank" rel="noreferrer">XboxDev</a> & <a href="https://huskynarr.de" target="_blank" rel="noreferrer">Huskynarr</a></p></div><nav className="footer-links" aria-label={c.legal}><a href="https://xboxdev.com/impressum/">{c.imprint}</a><a href="https://xboxdev.com/datenschutzerklaerung/">{c.privacy}</a><a href="https://github.com/XboxDevCom/agencies" target="_blank" rel="noreferrer">GitHub ↗</a></nav></footer>;
}
