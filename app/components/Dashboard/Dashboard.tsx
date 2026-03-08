'use client';

import React, { useEffect, useState } from 'react';
import styles from './Dashboard.module.css';
import { loadTransactions, Transaction, calculateStats } from '@/lib/data';

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadTransactions().then(data => {
      // Take only the first 5 for recent list
      setTransactions(data);
      setLoading(false);
    });
  }, []);

  // Calculate dynamic values
  const recentTx = transactions.slice(0, 5);
  const totalSpent = transactions.reduce((acc, t) => acc + t.amount, 0);
  
  // Mock stats for demo purposes
  const stats = {
    netWorth: 142893.00,
    netWorthChange: 4.2,
    monthlySpend: totalSpent,
    monthlyBudget: 3000,
  };

  const spendingPercent = Math.min((Math.abs(stats.monthlySpend) / stats.monthlyBudget) * 100, 100);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.date}>Tuesday, November 19</div>
        <h1>Welcome back, Eman</h1>
      </header>

      <div className={styles.gridMain}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Net Worth Card */}
          <div className={styles.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
              <span className={styles.label}>TOTAL NET WORTH</span>
              <div className={styles.trendBadge}>▲ {stats.netWorthChange}%</div>
            </div>
            <div className={styles.bigValue}>
              ${stats.netWorth.toLocaleString()}
            </div>
            <div style={{ marginTop: '32px', height: '60px', display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
              {/* Fake Chart Bars */}
              {[40, 45, 35, 50, 55, 60, 75, 65, 80, 70, 90, 100].map((h, i) => (
                <div key={i} style={{ flex: 1, background: i === 11 ? 'var(--color-brand)' : '#333', height: `${h}%`, borderRadius: '4px', transition: 'height 0.5s' }}></div>
              ))}
            </div>
          </div>

          {/* Monthly Spending */}
          <div className={styles.gridSub}>
             <div className={styles.card}>
               <span className={styles.label}>SPENT THIS MONTH</span>
               <div style={{ fontSize: '32px', fontWeight: '700', marginTop: '8px' }}>
                 ${Math.abs(stats.monthlySpend).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
               </div>
               <div className={styles.progressContainer}>
                 <div className={styles.progressFill} style={{ width: `${spendingPercent}%`, background: spendingPercent > 90 ? 'var(--color-expense)' : 'var(--color-warning)' }}></div>
               </div>
               <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                 {spendingPercent.toFixed(0)}% of budget
               </div>
             </div>
             
             <div className={styles.card}>
               <span className={styles.label}>INVESTMENTS</span>
               <div style={{ fontSize: '32px', fontWeight: '700', marginTop: '8px', color: 'var(--color-income)' }}>+24.5%</div>
               <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>YTD Return</div>
             </div>
             
             <div className={styles.card}>
               <span className={styles.label}>ACTIVE SUBS</span>
               <div style={{ fontSize: '32px', fontWeight: '700', marginTop: '8px' }}>8</div>
               <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>$142/mo total</div>
             </div>
          </div>

        </div>

        {/* Right Column - Transactions */}
        <div className={styles.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <span className={styles.label}>RECENT TRANSACTIONS</span>
            <span style={{ color: 'var(--color-brand)', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>View All</span>
          </div>
          
          <div className={styles.transactionList}>
            {loading ? (
               <div style={{ padding: '20px', color: '#666' }}>Loading transactions...</div>
            ) : (
               recentTx.map((t, i) => (
                <div key={i} className={styles.transactionRow}>
                  <div className={styles.iconWrapper}>
                    {t.amount < 0 ? '💸' : '💰'}
                  </div>
                  <div className={styles.details}>
                    <div className={styles.merchant}>{t.merchant}</div>
                    <div className={styles.category}>{t.category}</div>
                  </div>
                  <div className={styles.amount} style={{ color: t.amount > 0 ? 'var(--color-income)' : 'inherit' }}>
                    {t.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
