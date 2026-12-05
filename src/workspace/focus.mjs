// «Мой ход»: what waits for a role, and where a request stands on its path. Pure: no storage, no DOM.
export const STOPS = [['Разбор','Analysis'],['Требования','Requirements'],['Разработка','Development'],['Проверка','Review'],['Тест','Test'],['Запуск','Launch']];
const STOP_OF = {analysis:0,'needs-answer':0,ready:1,development:2,review:3,done:STOPS.length};
/** How many stops are behind the request: the current one is at this index; `done` is past the last. */
export const stopOf = stage => Object.hasOwn(STOP_OF,stage) ? STOP_OF[stage] : 0;
export const ROLES = {
  requester:{label:['Заказчик','Requester'],stages:['needs-answer']},
  analyst:{label:['Аналитик','Analyst'],stages:['analysis','review']},
  owner:{label:['Владелец продукта','Product owner'],stages:['ready','review']},
};
/** Why the request is this person's turn — one phrase per stage. */
export const WHY = {
  'needs-answer':['Аналитик ждет ваш ответ','The analyst is waiting for your answer'],
  analysis:['Новая заявка','New request'],
  ready:['Требования готовы','Requirements are ready'],
  review:['Сделано, нужна проверка','Done, needs a check'],
};
/** The role's own list and how many open requests move without it. An unknown role has nothing. */
export function focusFor(role,requests) {
  const stages=Object.hasOwn(ROLES,role)?ROLES[role].stages:[];
  const open=requests.filter(r=>r.stage!=='done');
  const mine=open.filter(r=>stages.includes(r.stage));
  return {mine,rest:open.length-mine.length};
}
