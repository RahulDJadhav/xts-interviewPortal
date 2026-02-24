import { useState, useEffect } from 'react';
import { Btn } from './ui';
import { Icons } from './ui/Icons';
import CandidateRow from './CandidateRow';
import AddCandidateModal from './modals/AddCandidateModal';
import CandidateModal from './modals/CandidateModal';
import { getStatuses } from '../api/InterviewPortalApis';
import s from './CandidatesModule.module.css';

export default function CandidatesModule({ candidates, activeRole, onAddCandidate, user }) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [statuses, setStatuses] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getStatuses();
        setStatuses(data);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, []);

  const filtered = candidates.filter(c => {
    const name = c.Candidate_name || c.name || '';
    const position = c.Candidate_position || c.position || '';
    const statusId = c.Current_status || c.status || '';
    const matchSearch = name.toLowerCase().includes(search.toLowerCase()) || position.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filterStatus === 'all' || statusId == filterStatus;
    return matchSearch && matchFilter;
  });

  const canAddCandidate = user && (user.roleId == 1 || user.roleId == 4);

  return (
    <div className={s.root}>
      <div className={s.head}>
        <div>
          <h2 className={s.title}>Candidates</h2>
          <p className={s.subtitle}>{candidates.length} candidates in the pipeline</p>
        </div>
        {canAddCandidate && <Btn onClick={() => setShowAdd(true)} variant="primary"><Icons.Plus /> Add Candidate</Btn>}
      </div>

      <div className={s.filters}>
        <div className={s.searchWrap}>
          <div className={s.searchIcon}><Icons.Search /></div>
          <input
            className={s.searchInput}
            placeholder="Search by name or position..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className={s.statusSelect} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Statuses</option>
          {statuses.map(st => <option key={st.Status_id} value={st.Status_id}>{st.Status_description}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className={s.empty}>
          <Icons.Users />
          <p className={s.emptyText}>{search || filterStatus !== 'all' ? 'No matching candidates' : 'No candidates yet'}</p>
        </div>
      ) : (
        <div className={s.list}>
          {filtered.map(c => <CandidateRow key={c.Candidate_id || c.id} candidate={c} onClick={() => setSelected(c)} />)}
        </div>
      )}

      {showAdd && <AddCandidateModal onClose={() => setShowAdd(false)} onAdd={onAddCandidate} user={user} />}
      {selected && <CandidateModal candidate={selected} onClose={() => setSelected(null)} activeRole={activeRole} user={user} />}
    </div>
  );
}
