import s from './DesktopDock.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faGear, faHouse, faUser } from '@fortawesome/free-solid-svg-icons';
import { ACCOUNT_URL, NHEXA_URL } from '@/config/api';

// The desktop's fixed tools, there whatever StreamBy's catalog says: Nhexa's home, the account,
// and the settings (not available yet). Font Awesome's, as on Nhexa's desktop in every app.
const TOOLS: { id: string; label: string; icon: IconDefinition; url: string }[] = [
  { id: 'home', label: 'Inicio', icon: faHouse, url: NHEXA_URL },
  { id: 'account', label: 'Cuenta', icon: faUser, url: ACCOUNT_URL },
];

export function DesktopDock() {
  return (
    <nav className={s.dock} data-testid="desktop-dock">
      {TOOLS.map(tool => (
        <button
          key={tool.id}
          type="button"
          className={s.tool}
          title={tool.label}
          aria-label={tool.label}
          onClick={() => { window.location.href = tool.url; }}
          data-testid={`dock-${tool.id}`}
        >
          <FontAwesomeIcon icon={tool.icon} />
        </button>
      ))}
      <span className={s.separator} />
      <button type="button" className={s.tool} title="Configuración (próximamente)" aria-label="Configuración (próximamente)" disabled data-testid="dock-settings">
        <FontAwesomeIcon icon={faGear} />
      </button>
    </nav>
  );
}
