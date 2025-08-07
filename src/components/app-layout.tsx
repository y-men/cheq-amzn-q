// AppLayout.tsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './app.layout.module.css';

interface NavItem {
    path: string;
    label: string;
}

interface AppLayoutProps {
    children: React.ReactNode;
}

const navigationItems: NavItem[] = [
    { path: '/', label: 'About' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/generative-qna', label: 'GenerativeQnA' },
    { path: '/console', label: 'Console' }

];

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
    return (
        <div className={styles.layout}>
            <nav className={styles.sidebar}>
                <ul className={styles.navList}>
                    {navigationItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `${styles.navItem} ${isActive ? styles.active : ''}`
                                }
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <main className={styles.main}>
                {children}
            </main>
        </div>
    );
};

export default AppLayout;
