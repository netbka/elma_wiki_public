import React from 'react';
import { Intro, Link } from './Site.jsx';
import './workspace/focus.css';

const QUESTIONS = [
  ['За пять секунд понятно, что это и чей ход','In five seconds it is clear what this is and whose turn it is'],
  ['Главная кнопка одна','There is one main button'],
  ['Состояние показано один раз','The state is shown once'],
  ['Состояние названо тем же словом, что в списке и в письме','The state uses the same word as the list and the notification'],
  ['Назван один человек или роль, чей сейчас ход','One person or role is named as having the turn'],
  ['Сказано, что будет дальше и когда','It says what happens next and when'],
  ['Суть и действие видны без прокрутки','The point and the action are visible without scrolling'],
  ['Описание без раскрытия не длиннее трех строк','The description is at most three lines before expanding'],
  ['Нет абзацев-инструкций','There are no paragraphs of instructions'],
  ['Цвет значит одно и то же на всех экранах','A colour means the same thing on every screen'],
  ['«Пусто», «ошибка» и «нет прав» выглядят по-разному','Empty, error and no access look different'],
  ['Нет пустых панелей и технических слов','There are no empty panels or technical words'],
];
const ORDER = [
  ['Почему это у вас: одна фраза','Why this is yours: one phrase'],
  ['Суть: что просят и где','The point: what is asked and where'],
  ['Что проверить: только риски, у каждого источник','What to check: only the risks, each with its source'],
  ['Действие: рекомендованное выделено, остальные на своих местах','The action: the recommended one is marked, the others stay in place'],
  ['Происхождение: по запросу','Where it came from: on request'],
];

export function InterfacePage({t}) {
  return <div className="container page-content">
    <Intro eyebrow={t('Как мы строим интерфейсы','How we build interfaces')} title={t('Система готовит, человек решает','The system prepares, a person decides')}>{t('Все, что можно вывести из данных, система выводит сама. Человеку остается то, что требует суждения. Экран показывает это решение, а не все, что есть в системе.','Whatever can be derived from the data, the system derives. A person is left with what needs judgement. The screen shows that decision, not everything the system holds.')}</Intro>
    <div className="prose">
      <h2>{t('Двенадцать вопросов к экрану','Twelve questions for a screen')}</h2>
      <p>{t('На каждый вопрос ответ «да» или «нет». Экран с тремя «нет» идет в переделку первым.','Each question is answered yes or no. A screen with three noes is redone first.')}</p>
      <ol className="interface-list">{QUESTIONS.map(([ru,en])=><li key={en}>{t(ru,en)}</li>)}</ol>
      <h2>{t('Три сигнала','Three signals')}</h2>
      <ul className="interface-signals">
        <li className="ok"><strong>{t('В порядке','All right')}</strong>{t('Проверено, можно не смотреть.','Checked; no need to look.')}</li>
        <li className="risk"><strong>{t('Риск','Risk')}</strong>{t('Стоит взглянуть. Решение за вами.','Worth a look. The decision is yours.')}</li>
        <li className="problem"><strong>{t('Проблема или нет данных','Problem or no data')}</strong>{t('Без решения дальше не пойдет.','It will not move on without a decision.')}</li>
      </ul>
      <h2>{t('Порядок экрана решения','The order of a decision screen')}</h2>
      <p>{t('Экран читается сверху вниз. Человек может остановиться, как только ему хватило.','The screen reads top to bottom. A person can stop as soon as they have enough.')}</p>
      <ol className="interface-list">{ORDER.map(([ru,en])=><li key={en}>{t(ru,en)}</li>)}</ol>
      <h2>{t('Сначала ваш ход','Your turn first')}</h2>
      <p>{t('Ни один экран не начинается с длинного списка. Сначала дела роли, потом все остальное. В учебном рабочем пространстве это экран «Мой ход».','No screen starts with a long list. The role’s own work comes first, everything else after. In the sample workspace this is the “My turn” screen.')}</p>
    </div>
    <div className="page-actions"><Link to="focus">{t('Открыть «Мой ход»','Open “My turn”')}</Link><Link to="requests" secondary>{t('Все заявки','All requests')}</Link></div>
  </div>;
}
