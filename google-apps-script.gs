/**
 * Приём заявок с калькулятора сайта «Клининг Консьерж» в Google Таблицу.
 *
 * КАК ПОДКЛЮЧИТЬ (один раз):
 *  1. Создайте Google Таблицу. Лист назовите «Заявки» и сделайте шапку в первой строке:
 *     Дата и время | Имя | Телефон | Расчёт | Итог | Комментарий | Страница | Статус
 *  2. В таблице: Расширения → Apps Script. Удалите код-заглушку и вставьте этот файл целиком.
 *  3. Заполните константы ниже: SHEET_ID (id из адреса таблицы между /d/ и /edit),
 *     TOKEN (должен совпадать с REQUEST_TOKEN в script.js), при желании NOTIFY_EMAIL.
 *  4. Развернуть → Новое развёртывание → тип «Веб-приложение»:
 *     • Запуск от имени: «Я» (владелец таблицы)
 *     • Доступ: «Все» (иначе сайт не сможет отправить запрос)
 *     → Развернуть → скопировать URL, заканчивающийся на /exec.
 *  5. Вставить этот URL в script.js в константу APPS_SCRIPT_URL.
 *
 * ВАЖНО: после изменения кода создавайте «Новое развёртывание» (или обновляйте существующее):
 *   Развернуть → Управление развёртываниями → ✎ (изменить) → Версия: «Новая версия» → Развернуть.
 * Иначе Google продолжит отдавать старую версию скрипта (URL /exec при этом останется тот же).
 */

const SHEET_ID = '135yGVPIUkNJbC2rMk9B7aD9NlfOat4LJ6CDWyFq49uo'; // таблица «Заявки — Клининг Консьерж»
const SHEET_NAME = 'Заявки';
const TOKEN = 'cleanconcierge-2026';          // должен совпадать с REQUEST_TOKEN в script.js
const NOTIFY_EMAIL = '';                      // опционально: почта для дублирования заявок (например, cleaning.concierge@mail.ru)

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(raw);

    if (body.token !== TOKEN) return json({ ok: false, error: 'forbidden' });

    // Honeypot: скрытое поле формы. Если бот его заполнил — тихо отвечаем «ок», ничего не записываем.
    if (body.honeypot) return json({ ok: true });

    const phone = String(body.phone || '').trim();
    if (!/^\+?\d[\d\s\-()]{9,20}$/.test(phone)) return json({ ok: false, error: 'phone' });

    const name = String(body.name || '').trim().slice(0, 80);
    const comment = String(body.comment || '').trim().slice(0, 500);
    const estimate = String(body.estimate || '').slice(0, 4000);
    const total = String(body.total || '').slice(0, 40);
    const page = String(body.page || '').slice(0, 200);

    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error('Лист "' + SHEET_NAME + '" не найден');

    // Префикс-апостроф заставляет таблицу сохранить значение как ТЕКСТ.
    // Без него «+7 (924) 215-00-35» и строки расчёта, начинающиеся с «-»,
    // Google Таблица воспринимает как формулы и показывает #ERROR!.
    const cell = (value) => "'" + String(value == null ? '' : value);

    sheet.appendRow([
      cell(Utilities.formatDate(new Date(), 'Europe/Moscow', 'dd.MM.yyyy HH:mm')),
      cell(name),
      cell(phone),
      cell(estimate),
      cell(total),
      cell(comment),
      cell(page),
      cell('Новая')
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        'Новая заявка с калькулятора',
        'Телефон: ' + phone + '\n' +
        'Имя: ' + (name || '—') + '\n' +
        'Комментарий: ' + (comment || '—') + '\n\n' +
        estimate + '\n\n' +
        (total ? 'Предварительный итог: ' + total + '\n' : '') +
        'Страница: ' + page
      );
    }

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// Проверка здоровья: открыть URL /exec в браузере — должно вернуться {"ok":true,"service":"..."}
function doGet() {
  return json({ ok: true, service: 'cleaning-concierge-requests' });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
