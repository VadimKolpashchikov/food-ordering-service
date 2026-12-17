import type { ReactNode } from 'react';
import styles from './ColumnPageLayout.module.scss';

export default function ColumnPageLayout({
  children, header, maxWidth,
}: {
  children?: ReactNode;
  header?: ReactNode;
  maxWidth?: number;
}) {
  return (
    <div className={styles['column-page-layout']} style={{ maxWidth: maxWidth ? `${maxWidth}px` : '100%' }}>
      {header && (
        <div className={styles['column-page-layout__header']}>
          {header}
        </div>
      )}

      {children}
    </div>
  );
}
