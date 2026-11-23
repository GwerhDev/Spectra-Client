import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NotificationsButton } from '@/app/components/ui/NotificationsButton/NotificationsButton';
import { AppSwitcher } from '@/app/components/ui/AppSwitcher/AppSwitcher';
import { AppTitle } from '@/app/components/ui/AppTitle/AppTitle';
import { NavIcon, type NavIconName } from '@/app/components/ui/NavIcon/NavIcon';
import { Desktop } from '@/app/components/Desktop';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setMinimized, toggleMinimized } from '@/store/desktopSlice';
import styles from './EditorialShell.module.css';

// Each section's icon, solid and of the arcane as Spellcast's: the dungeon's gate (home), the
// eye that sees what's on (live), the scroll (the catalog), the hourglass (the schedule), the
// wizard's hat (gathering to collaborate). Their parts move in place, hovered or while their
// section is open (see NavIcon).
const NAV_ITEMS: { id: string; label: string; path: string; icon: NavIconName }[] = [
  { id: 'home',      label: 'Home',        path: '/',          icon: 'gate' },
  { id: 'live',      label: 'Live',        path: '/live',      icon: 'eye' },
  { id: 'catalog',   label: 'Catalog',     path: '/catalog',   icon: 'scroll' },
  { id: 'agenda',    label: 'Schedule',    path: '/agenda',    icon: 'hourglass' },
  { id: 'colaborar', label: 'Collaborate', path: '/colaborar', icon: 'hat' },
];

// Whether the menu is folded to its rail of icons, kept for the next visit (it may not be kept:
// a private window, blocked storage).
const COLLAPSED_KEY = 'spectra.sidebarCollapsed';
const readCollapsed = () => { try { return localStorage.getItem(COLLAPSED_KEY) === '1'; } catch { return false; } };
const keepCollapsed = (value: boolean) => { try { localStorage.setItem(COLLAPSED_KEY, value ? '1' : '0'); } catch { /* not kept */ } };

export function EditorialShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const minimized = useAppSelector(st => st.desktop.minimized);
  const dispatch = useAppDispatch();
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const toggleCollapsed = () => setCollapsed(was => { keepCollapsed(!was); return !was; });

  const active = NAV_ITEMS.find(it =>
    it.path === '/' ? location.pathname === '/' : location.pathname.startsWith(it.path)
  )?.id ?? 'home';

  return (
    <div className={styles.shell}>

      <Desktop />

      <div className={styles.window}>

      {/* ── Top header bar — stays put, only the body below minimizes ── */}
      <header className={styles.header}>
        {/* The app's mark and title, centered, go home; on the right, the bell (not yet: a mock)
            and, after it, the apps icon, Nhexa's apps: as in Nhexa's other apps. */}
        <AppTitle label="Spectra" onClick={() => navigate('/')} />
        <div className={styles.headerRight}>
          <NotificationsButton />
          <AppSwitcher onClick={() => dispatch(toggleMinimized())} />
        </div>
      </header>

      {/* ── Body: sidebar + content ── */}
      <motion.div
        className={styles.body}
        data-minimized={minimized}
        onClick={minimized ? () => dispatch(setMinimized(false)) : undefined}
        animate={minimized ? { scale: 0.52, y: '-8%', borderRadius: 16 } : { scale: 1, y: 0, borderRadius: 10 }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        style={{ transformOrigin: 'center' }}
      >

        {/* Sidebar, as Spellcast's: open, each section its icon and its name; folded (its button at
            the bottom), a rail of their icons only. */}
        <div className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : styles.sidebarExpanded}`} data-testid="sidebar">
          <nav className={styles.rail} aria-hidden={!collapsed} data-testid="sidebar-rail">
            {NAV_ITEMS.map(it => (
              <button
                key={it.id}
                tabIndex={collapsed ? 0 : -1}
                title={it.label}
                aria-label={it.label}
                onClick={() => navigate(it.path)}
                className={`${styles.railIcon} ${active === it.id ? styles.railIconActive : ''}`}
                aria-current={active === it.id ? 'page' : undefined}
              >
                <NavIcon name={it.icon} active={active === it.id} />
              </button>
            ))}
          </nav>

          <nav className={styles.panel} aria-hidden={collapsed} data-testid="sidebar-panel">
            {NAV_ITEMS.map(it => (
              <button
                key={it.id}
                tabIndex={collapsed ? -1 : 0}
                onClick={() => navigate(it.path)}
                className={`${styles.navItem} ${active === it.id ? styles.navItemActive : ''}`}
                aria-current={active === it.id ? 'page' : undefined}
              >
                <NavIcon name={it.icon} active={active === it.id} className={styles.navIcon} />
                {it.label}
              </button>
            ))}

            <div className={styles.sidebarSpacer}/>

            <div className={styles.sidebarBottom}>
              <button className={styles.liveBtn} tabIndex={collapsed ? -1 : 0}>
                <NavIcon name="ghost" className={styles.navIcon} />
                In room
              </button>
            </div>
          </nav>

          {/* Folds and unfolds the menu: three bars folded, shrunk to dots open. */}
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={toggleCollapsed}
            title={collapsed ? 'Expand menu' : 'Collapse menu'}
            aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
            aria-expanded={!collapsed}
            data-testid="sidebar-toggle-btn"
          >
            <span className={`${styles.toggleIcon} ${collapsed ? styles.toggleIconBars : styles.toggleIconDots}`} aria-hidden="true">
              <span className={styles.toggleBar} />
              <span className={styles.toggleBar} />
              <span className={styles.toggleBar} />
            </span>
          </button>
        </div>

        {/* Content */}
        <main className={styles.main}>
          <div key={location.pathname} className={styles.page}>
            <Outlet/>
          </div>
        </main>

        {/* On a narrow screen the menu is a bar at the bottom: each section an icon, its name
            under it (as Spellcast's menu on a phone). */}
        <nav className={styles.mobileNav} aria-label="Sections">
          {NAV_ITEMS.map(it => (
            <button
              key={it.id}
              onClick={() => navigate(it.path)}
              className={`${styles.mobileTile} ${active === it.id ? styles.mobileTileActive : ''}`}
              aria-current={active === it.id ? 'page' : undefined}
            >
              <NavIcon name={it.icon} active={active === it.id} className={styles.mobileTileIcon} />
              <span className={styles.mobileTileLabel}>{it.label}</span>
            </button>
          ))}
        </nav>

      </motion.div>
      </div>
    </div>
  );
}
