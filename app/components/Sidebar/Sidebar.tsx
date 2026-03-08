'use client';

import React from 'react';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const menuItems = [
    { icon: '📊', label: 'Dashboard', active: true },
    { icon: '💳', label: 'Transactions', active: false },
    { icon: '📈', label: 'Investments', active: false },
    { icon: '💰', label: 'Budget', active: false },
    { icon: '⚙️', label: 'Settings', active: false },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoMark} />
        <span>Vault</span>
      </div>

      <nav className={styles.nav}>
        {menuItems.map((item) => (
          <a 
            key={item.label} 
            href="#" 
            className={`${styles.navItem} ${item.active ? styles.active : ''}`}
          >
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>

      <div className={styles.userSection}>
        <div className={styles.avatar}>EM</div>
        <div className={styles.userInfo}>
          <span className={styles.userName}>Eman Chan</span>
          <span className={styles.userHandle}>Pro Member</span>
        </div>
      </div>
    </aside>
  );
}
