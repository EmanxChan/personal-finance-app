import styles from './Layout.module.css';
import Sidebar from './components/Sidebar/Sidebar';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={styles.body}>
        <Sidebar />
        <main className={styles.main}>
          {children}
        </main>
      </body>
    </html>
  );
}
