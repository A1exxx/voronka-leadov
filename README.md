# Воронка лидов: как встроить

Нужен один файл `dist/funnel.js` (без библиотек). Работает в любой веб-программе: обычный сайт, React, Vue, мини-приложение Telegram, приложение со встроенным браузером. Стили изолированы: программа не ломает воронку, воронка не ломает программу. Вид зависит от ширины блока, а не экрана: в узком блоке (до 860 пикселей) включается телефонный вид.

## Подключение

```html
<div id="slot" style="height:100dvh"></div>
<script src="funnel.js"></script>
<script type="module">
  const funnel = SalesFunnel.mount('#slot', {
    data: await (await fetch('/api/funnel')).json(),      // { config, leads }
    onEvent: ev => fetch('/api/funnel/events', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(ev) })
  });
</script>
```

У блока должна быть высота. Рабочий пример: `examples/host.html`. Все типы данных: `dist/funnel.d.ts`.

React:

```jsx
import { useEffect, useRef } from 'react';
import './funnel.js';
export function Funnel({ data, onEvent }) {
  const box = useRef(null), cb = useRef(onEvent);
  cb.current = onEvent;
  useEffect(() => {
    const el = window.SalesFunnel.mount(box.current, { data, onEvent: e => cb.current(e) });
    return () => el.remove();
  }, []);
  return <div ref={box} style={{ height: '100%' }} />;
}
```

## Внутри Telegram

Пример: `examples/miniapp.html`. Если на странице подключён `telegram-web-app.js` и она открыта в Telegram, воронка сама: раскрывается на весь экран, отключает закрытие смахиванием, показывает кнопку «Назад» Telegram, берёт цвета темы, учитывает вырезы экрана, открывает лида по ссылке `t.me/бот/приложение?startapp=lead_77`. Выключить: `telegram: 'off'`, оставить свои цвета: `colors: 'own'`.

Лид определяется по `telegram: {id, username, blocked, started}`. Телефон необязателен.

| Источник (`type`) | Когда можно писать клиенту |
|---|---|
| `bot` | после Start и пока бот не заблокирован; ссылка `t.me/бот?start=метка` говорит, откуда пришёл |
| `business` | личный аккаунт через Telegram Business: бот отвечает 24 часа после последнего сообщения клиента |
| `channel` | сообщения каналу: ответ в ту же ветку |
| `group` | ответ в группе виден всем, автосообщения туда не уходят |

Что делает сервер бота:

1. Сообщение от клиента: найти лида по Telegram ID, нет его: `addLead`, есть: `receiveMessage(id, {text, kind, duration, url})`.
2. Событие `message.send`: отправить клиенту через `channel` и `telegramId`; `kind` равен `text`, `photo` или `file`, сам файл лежит в `file`.
3. Событие `contact.request`: отправить клиенту кнопку «Поделиться номером», потом `updateLead(id, {phone})`.
4. Клиент заблокировал бота (ошибка 403 или `my_chat_member`): `updateLead(id, {telegram: {blocked: true}})`.
5. Уведомления команде по `config.notify` и тихим часам `config.quiet`. Кнопки под карточкой: «Взять себе», «Ответить», «Этап», «Карточка». Образец поведения: `demo/demo.js`.
6. Сотрудник нажал Start по ссылке `?start=team_<id>`: отметить `team[].ok = true`.
7. Проверять `initData` (подпись и срок) на каждый запрос.

## Из программы в воронку

| Вызов | Когда |
|---|---|
| `funnel.addLead({...})` | пришёл новый лид; если ответственный не указан, назначит по правилам источника |
| `funnel.receiveMessage(id, 'текст')` | клиент написал |
| `funnel.updateLead(id, {...})` | лид изменился в другом месте |
| `funnel.removeLead(id)` | лида удалили |
| `funnel.openLead(id)` | открыть карточку, например из уведомления |
| `funnel.data = {config, leads}` | заменить всё; чтение `funnel.data` отдаёт текущее состояние |

Эти вызовы не возвращают обратно то же самое событие. Исключение: автодействия, например приветствие новому лиду и назначение ответственного.

## Из воронки в программу

Каждое событие приходит в `onEvent` (и как событие `funnel` на элементе): `lead.created`, `lead.moved`, `lead.updated`, `lead.deleted`, `lead.tasks`, `message.send`, `contact.request`, `note.added`, `config.changed`.

`message.send` означает «отправь это клиенту». Автоматическое сообщение приходит через 6,5 секунды, чтобы его успели отменить кнопкой «Вернуть». Настройка: `undo-ms`.

## Настройки

| Настройка | Что даёт |
|---|---|
| `sections: ['leads','stats']` | какие разделы показать; без `set` менеджер не меняет этапы |
| `theme: 'light' / 'dark' / 'auto'` | оформление |
| `'back-button': true` | кнопка «назад» на телефоне закрывает карточку; не включать, если программа сама управляет историей браузера |
| `rules: 'off'` | автодействия выполняет ваш сервер, воронка их только настраивает |

Цвета и шрифт: `sales-funnel { --sf-accent: #1f4f8f; --sf-accent-soft: #dfe9f6; --sf-f: 'Inter', sans-serif }`. Для тёмного оформления те же имена с приставкой `--sf-dark-`. Если блок стоит у нижнего края экрана телефона: `--sf-safe-bottom: env(safe-area-inset-bottom)`.

## Что остаётся на стороне программы

- Хранение данных и проверка прав на сервере. `sections` только прячет экраны, это не защита.
- Сам бот и его сервер (список выше).
- Автодействия по времени («стоит дольше», «клиент молчит»), уведомления команде, автоматический перевод в другой этап. Воронка хранит правило, но выполняет сама только сообщение, задачу, назначение и передачу боту при входе в этап и при ответе клиента.
- Одновременная работа нескольких людей: сервер рассылает изменения, программа вызывает `updateLead`.

Сборка после правок в `src/`: `python build/bundle.py`.
