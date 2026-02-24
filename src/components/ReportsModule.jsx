import { useMemo } from 'react';
import { C } from '../constants/theme';
import s from './ReportsModule.module.css';

export default function ReportsModule({ candidates }) {
  const stats = useMemo(() => {
    const total = candidates.length;
    const byStatus = {};

    candidates.forEach((c) => {
      const key = String(c.Status_description || c.status || 'Unknown').trim() || 'Unknown';
      byStatus[key] = (byStatus[key] || 0) + 1;
    });

    const normalized = Object.entries(byStatus).map(([label, count]) => ({ label, count }));
    const pending = normalized.filter(s => s.label.toLowerCase().includes('pending')).reduce((a, b) => a + b.count, 0);
    const confirmed = normalized.filter(s => s.label.toLowerCase().includes('interview confirmed')).reduce((a, b) => a + b.count, 0);
    const completed = Math.max(total - pending - confirmed, 0);

    const statusRows = normalized.sort((a, b) => b.count - a.count);

    const statusColor = (label) => {
      const k = label.toLowerCase();
      if (k.includes('reject')) return '#ef4444';
      if (k.includes('clear')) return C.green;
      if (k.includes('hold')) return C.amber;
      if (k.includes('pending')) return C.amber;
      if (k.includes('interview confirmed')) return C.blue;
      return C.accent;
    };

    const coloredRows = statusRows.map((row) => ({ ...row, color: statusColor(row.label) }));

    return { total, pending, confirmed, completed, rows: coloredRows };
  }, [candidates]);
  
  return (
    <div className={s.root}>
      <h2 className={s.title}>Reports & Analytics</h2>
      <div className={s.statsGrid}>
        <div className={s.card}><p className={s.label}>Total</p><p className={s.value} style={{ color: C.accent }}>{stats.total}</p></div>
        <div className={s.card}><p className={s.label}>Pending</p><p className={s.value} style={{ color: C.amber }}>{stats.pending}</p></div>
        <div className={s.card}><p className={s.label}>Interview Confirmed</p><p className={s.value} style={{ color: C.blue }}>{stats.confirmed}</p></div>
        <div className={s.card}><p className={s.label}>Completed</p><p className={s.value} style={{ color: C.green }}>{stats.completed}</p></div>
      </div>
      <div className={s.pipelineBox}>
        <h3 className={s.pipelineTitle}>Pipeline Status</h3>
        {stats.rows.map((row) => (
          <div key={row.label} className={s.row}>
            <div className={s.rowHead}><span className={s.rowLabel}>{row.label}</span><span className={s.rowValue} style={{ color: row.color }}>{row.count}</span></div>
            <div className={s.barTrack}><div className={s.barFill} style={{ background: row.color, width: `${stats.total > 0 ? (row.count / stats.total) * 100 : 0}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
