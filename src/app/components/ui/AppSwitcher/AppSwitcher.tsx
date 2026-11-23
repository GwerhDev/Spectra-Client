import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHexagonNodes } from '@fortawesome/free-solid-svg-icons';
import styles from './AppSwitcher.module.css';

interface AppSwitcherProps {
  onClick: () => void;
}

// Opens Nhexa's apps (the desktop): the apps icon (hexagon nodes), at the header's right, as in
// Nhexa's other apps.
export function AppSwitcher({ onClick }: AppSwitcherProps) {
  return (
    <button
      type="button"
      className={styles.trigger}
      onClick={onClick}
      title="Nhexa apps"
      aria-label="Nhexa apps"
      data-testid="app-switcher-trigger"
    >
      <FontAwesomeIcon icon={faHexagonNodes} data-testid="app-switcher-apps-icon" />
    </button>
  );
}
