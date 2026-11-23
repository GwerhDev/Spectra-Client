import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell } from '@fortawesome/free-solid-svg-icons';
import styles from './NotificationsButton.module.css';

interface NotificationsButtonProps {
  // What opens the notifications (none yet: the bell is there, as in Nhexa's other apps).
  onClick?: () => void;
}

// The header's notifications: a bell, before the apps icon, as in Nhexa's other apps.
export function NotificationsButton({ onClick }: NotificationsButtonProps) {
  return (
    <button type="button" className={styles.button} onClick={onClick} title="Notifications" aria-label="Notifications" data-testid="notifications-button">
      <FontAwesomeIcon icon={faBell} />
    </button>
  );
}
