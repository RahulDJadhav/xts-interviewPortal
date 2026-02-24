import { useState } from 'react';
import { Avatar } from './ui';
import { Icons } from './ui/Icons';
import s from './CandidateRow.module.css';

export default function CandidateRow({ candidate: c, onClick }) {
  const [hov, setHov] = useState(false);
  const name = c.Candidate_name || c.name;
  const position = c.Candidate_position || c.position;
  const experience = c.Candidate_experience ? `${c.Candidate_experience} years` : (c.experience || '');
  const skills = c.Candidate_skills
    ? (typeof c.Candidate_skills == 'string' ? c.Candidate_skills.split(',').map(sk => sk.trim()) : c.Candidate_skills)
    : (c.skills || []);
  const status = c.Status_description || c.status || 'Pending';

  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} className={`${s.row} ${hov ? s.rowHover : ''}`}>
      <div className={s.left}>
        <Avatar name={name} />
        <div>
          <p className={s.name}>{name}</p>
          <p className={s.meta}>{position} · {experience}</p>
        </div>
      </div>
      <div className={s.skills}>
        {skills.slice(0, 3).map((skill, i) => <span key={i} className={s.skillTag}>{skill}</span>)}
      </div>
      <div className={s.right}>
        <span className={s.status}>{status}</span>
        <div className={s.chev}><Icons.ChevronR /></div>
      </div>
    </div>
  );
}
