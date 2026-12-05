import React from 'react';
import {CheckIcon} from '@primer/octicons-react';
import {text} from './model.mjs';
import {STOPS,ROLES,WHY,stopOf,focusFor} from './focus.mjs';
import './focus.css';

export function StageChain({stage,t}) {
  const at=stopOf(stage);
  return <ol className="stage-chain" aria-label={t('Путь заявки','Request path')}>{STOPS.map((stop,i)=><li key={i} className={i<at?'passed':i===at?'current':undefined} aria-current={i===at?'step':undefined}><span className="stage-pip" aria-hidden="true">{i<at&&<CheckIcon size={12}/>}</span><span className="stage-name">{text(stop,t)}</span></li>)}</ol>;
}

export function Focus({t,query,requests}) {
  const role=Object.hasOwn(ROLES,query.get('role'))?query.get('role'):'analyst';
  const {mine,rest}=focusFor(role,requests);
  return <section className="focus" aria-labelledby="focus-title">
    <div className="focus-roles" role="group" aria-label={t('Роль','Role')}>{Object.entries(ROLES).map(([id,r])=><a key={id} href={`#focus?role=${id}`} aria-current={id===role?'true':undefined}>{text(r.label,t)}</a>)}</div>
    <div className="focus-head">
      <span className={`focus-sign ${mine.length?'has-work':'clear'}`} aria-hidden="true">{mine.length||<CheckIcon size={32}/>}</span>
      <h1 id="focus-title">{mine.length?t('Ваш ход','Your turn'):t('Дел нет','Nothing waiting')}</h1>
    </div>
    {mine.length>0&&<ul className="focus-list">{mine.map(r=><li key={r.id}>
      <p className="focus-why">{text(WHY[r.stage],t)}</p>
      <a className="focus-title" href={`#requests/${r.id}`}>{text(r.title,t)}</a>
      <StageChain stage={r.stage} t={t}/>
    </li>)}</ul>}
    {rest>0&&<p className="focus-rest"><a href="#requests">{t(`Остальные заявки идут без вас: ${rest}`,`Other requests move without you: ${rest}`)}</a></p>}
    <p className="focus-note"><a href="#interface">{t('Почему экран устроен так','Why the screen is built this way')}</a></p>
  </section>;
}
