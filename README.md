# 🎭 Playwright Automation Practice — Vasyl Kozlov

Цей репозиторій містить серію практичних завдань та автотестів, виконаних у межах курсу з автоматизації тестування на **Playwright** (JavaScript / TypeScript).

## 📁 Структура проєктів та тасок

* **`qa_pw_intro`** — Вступний проєкт та приклади тестів для ознайомлення з Playwright (`Playwright intro lesson`).
* **`PW1` (`qa_pw_built_in_locators`)** — Практика використання вбудованих локаторів Playwright (`built-in locators`).
* **`PW task 5` (`qa_pw_test_organization`)** — Практичні завдання з організації та структурування тестових файлів.
* **`PW4` (`qa_pw_wizard_bank_test`)** — Набір автотестів для додатку **Wizard Bank**:
  * Перевірка коректності даних клієнта;
  * Логаут користувача;
  * Відкриття депозиту;
  * Перевірка порожнього списку транзакцій;
  * Перевірка неможливості зняття коштів з порожнього балансу.
* **`assertion task` (`qa_pw_visibility_assertions`)** — Практика роботи з перевірками видимості елементів за допомогою `expect(locator).toBeVisible()`.
* **`NevativeAssertion Task` (`qa_pw_text_assertions`)** — Практика роботи з текстом та негативними асершенами через `expect(locator).toContainText()`.
* **`Cappuccino Cup Test Task` (`qa_pw_coffee_cart_locators`)** — Практичне завдання з пошуку локаторів для веб-додатка **Coffee Cart**.
* **`PW POM task1` (`qa_pw_pom_basics`)** — Базова реалізація паттерну **Page Object Model (POM)** для функціоналу реєстрації (Sign Up) в додатку **Conduit**.
* **`PW POM task2` (`qa_pw_coffecart_pom`)** — Рефакторинг та оновлення тестових сценаріїв для **Coffee Cart** з використанням **POM**.
* **`baseURL PW task` (`qa_pw_test_configuration`)** — Налаштування тестової конфігурації Playwright та робота з `baseURL`.

---

## ⚙️ Як запустити тести локально

1. Клонувати репозиторій:
   ```bash
   git clone [https://github.com/flying-leg/qaapr26-VasylKozlov.git](https://github.com/flying-leg/qaapr26-VasylKozlov.git)
