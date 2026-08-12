# AutomationExercise — UI & API Test Automation
## 1. Название проекта
AutomationExercise — UI & API Test Automation**
Автоматизация тестирования интернет-магазина https://www.automationexercise.com/ с использованием Playwright.

## 2. Описание тестируемого сайта
https://www.automationexercise.com/ — демонстрационный интернет-магазин, предназначенный для практики автоматизации тестирования.

В проекте автоматизировано тестирование следующих функциональностей:

* главная страница;
* регистрация пользователя;
* авторизация;
* выход из аккаунта;
* удаление аккаунта;
* список товаров;
* детали товара;
* поиск товаров;
* фильтрация по категориям и брендам;
* добавление и удаление товаров из корзины;
* изменение количества товара;
* оформление заказа;
* оплата заказа;
* работа с файлами(загрузка, проверка содержимого);
* отзывы о товарах;
* форма обратной связи;
* подписка на обновления;
* навигация между страницами;
* User API.

## 3. Используемый инструмент
Основной инструмент автоматизации:
**Playwright**

Используемые технологии:
* Node.js
* JavaScript
* Playwright Test
* ESLint
* Prettier
* Git
* GitHub Actions

Браузеры:
* Chromium

## 4. Версия Node.js
Проект разработан и протестирован на:
Node.js v20.13.1

---

## 5. Установка проекта
Клонировать репозиторий:
```bash
git clone <REPOSITORY_URL>
```

Перейти в директорию проекта:
```bash
cd finalWork
```

Установить зависимости:
```bash
npm install
```

Установить браузеры Playwright:
```bash
npx playwright install
```

После установки проект готов к запуску.

---

## 6. Локальный запуск
Запуск всех тестов:

```bash
npm run test:regression
```

По умолчанию тесты запускаются в Chromium.
Запуск с открытым браузером:
```bash
npx playwright test --headed
```

---

## 7. Команды запуска UI-тестов
Отдельные UI-наборы:

### Authentication
```bash
npm run test:auth
```

### Cart
```bash
npm run test:cart
```

### Home page
```bash
npm run test:home
```

### Products
```bash
npm run test:products
```

### Search
```bash
npm run test:search
```

### Subscription
```bash
npm run test:subscription
```

### Contact Us
```bash
npm run test:contact_us
```

### Product Review
```bash
npm run test:review
```

### Filters
```bash
npm run test:filter
```

### Navigation
```bash
npm run test:navigation
```

### Checkout
```bash
npm run test:checkout
```

---

## 8. Команды запуска API-тестов
Запуск всех API-тестов:
```bash
npm run test:api
```

Запуск тестов User API:
```bash
npm run test:api:users
```

API-тесты помечены тегом: @api

## 9. Команда запуска Smoke-набора
Smoke-набор содержит основные критичные проверки приложения.
Запуск:
```bash
npm run test:smoke
```
Smoke-тесты отмечены тегом: @smoke

## 10. Команда запуска Regression-набора
Regression-набор включает все автоматизированные тесты проекта.

Запуск:


```bash
npm run test:regression
```

Фактически команда выполняет:
```bash
npx playwright test
```

---

## 11. Команда запуска Lint
Для проверки JavaScript-кода используется ESLint.

Запуск:
```bash
npm run lint
```

ESLint проверяет исходный код проекта и исключает сгенерированные директории:
* `node_modules/`
* `playwright-report/`
* `test-results/`

Так же в ESLint в игнор вынесена фикстура блокировщика рекламы. Наличие blockAds в фикстуре вызывает этот метод перед каждым тестом,
однако ESLint распознает blockAds как неиспользуемый.
---

## 12. Команда проверки форматирования
Для форматирования используется Prettier.
Проверить форматирование без изменения файлов:
```bash
npm run format:check
```

Автоматически отформатировать проект:
```bash
npm run format
```

---

## 13. Команда открытия Report
После выполнения Playwright-тестов HTML Report можно открыть командой:

```bash
npx playwright show-report
```

Report содержит:

* список тестов;
* статус каждого теста;
* время выполнения;
* информацию об ошибках;
* screenshots;
* traces;
* дополнительные данные выполнения тестов.

---

## 14. Структура проекта
finalWork/
│
├── tests/
│   ├── ui/
│   │   ├── auth.spec.js
│   │   ├── cart.spec.js
│   │   ├── checkout.spec.js
│   │   ├── contact_us.spec.js
│   │   ├── filter.spec.js
│   │   ├── home.spec.js
│   │   ├── navigation.spec.js
│   │   ├── product_review.spec.js
│   │   ├── products.spec.js
│   │   ├── search.spec.js
│   │   └── subscription.spec.js
│   │
│   └── api/
│       └── users.spec.js
│
├── pages/
│   ├── AccountCreatedPage.js
│   ├── BasePage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── ContactPage.js
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── PaymentDonePage.js
│   ├── PaymentPage.js
│   ├── ProductDetailsPage.js
│   ├── ProductsPage.js
│   ├── SignupPage.js
│   └── index.js
│
├── components/
│   ├── AddedToCartModalComponent.js
│   ├── CartTableComponent.js
│   ├── FooterComponent.js
│   ├── FilterComponent.js
│   ├── HeaderComponent.js
│   ├── ProductCardComponent.js
│   └── index.js
│
├── fixtures/
│   └── fixtures.js
│
├── helpers/
│   └── helpers.js
│
├── api/
│   └── UserApi.js
│
├── test-data/
│   └── testData.js
│
├── playwright.config.js
├── eslint.config.js
├── .prettierrc
├── package.json
├── package-lock.json
├── test-cases.xlsx
└── README.md
```

### Основные директории
**tests/** - cодержит автоматизированные тесты.
**pages/** - Page Object классы страниц приложения.
**components/** - переиспользуемые UI-компоненты, например Header, Footer и т.д..
**fixtures/** - Playwright fixtures для подготовки тестового окружения и переиспользования объектов.
**helpers/** - вспомогательные функции, например генерация тестовых пользователей.
**api/**  классы для взаимодействия с API.

---

## 15. Теги
В проекте используются следующие основные теги.

### `@smoke`
Критичные проверки основного функционала приложения.
Запуск:
```bash
npm run test:smoke
```

### `@api`
API-тесты.
Запуск:
```bash
npm run test:api
```

### `@negative`
Негативные сценарии.

```text
@negative
```

Тег может использоваться вместе с другими:


---

## 16. GitHub Actions
Проект использует **GitHub Actions** для автоматического запуска проверок.

CI pipeline предназначен для автоматической проверки проекта после изменений в репозитории.

---

## 17. Environment Variables
Для локального запуска используется переменная окружения:
BASE_URL
Она определяет базовый URL тестируемого приложения.

В `playwright.config.js` используется значение:

```js
baseURL: process.env.BASE_URL || 'https://www.automationexercise.com'
```

Таким образом, если `BASE_URL` не задана, используется URL по умолчанию.
Для локальной разработки environment variables можно хранить в `.env`-файле.
Файл `.env` не должен добавляться в Git, если он содержит секретные данные.

---

## 18. Известные ограничения проекта
* Проект использует демонстрационный сайт Automation Exercise, поэтому стабильность и доступность внешнего сервиса не контролируются проектом.
* Некоторые элементы сайта могут изменяться без предварительного уведомления.
* На сайте присутствуют рекламные элементы, которые могут перекрывать UI-элементы. Для снижения flaky-поведения используется `blockAds` fixture.
* UI-тесты зависят от доступности внешнего сайта и его текущего состояния.
* Некоторые тестовые данные генерируются динамически, поэтому тесты требуют стабильной работы API.
* API и UI тесты используют общий внешний тестовый ресурс.
* Запуск тестов в нескольких браузерах увеличивает общее время выполнения regression-набора.
* Некоторые тесты выполняют реальные действия с тестовыми пользователями и поэтому требуют корректного удаления созданных данных после выполнения.
* Проект не предназначен для нагрузочного или performance-тестирования.
* Проверки безопасности не входят в текущий scope проекта.

---

## Основные команды
| Команда                      | Назначение                 |
| ---------------------------- | -------------------------- |
| `npm run test:regression`    | Запуск всех тестов         |
| `npm run test:smoke`         | Запуск Smoke-тестов        |
| `npm run test:api`           | Запуск API-тестов          |
| `npm run test:api:users`     | Запуск User API            |
| `npm run test:auth`          | Authentication UI          |
| `npm run test:cart`          | Cart UI                    |
| `npm run test:home`          | Home UI                    |
| `npm run test:products`      | Products UI                |
| `npm run test:search`        | Search UI                  |
| `npm run test:subscription`  | Subscription UI            |
| `npm run test:contact_us`    | Contact Us UI              |
| `npm run test:review`        | Product Review UI          |
| `npm run test:filter`        | Filter UI                  |
| `npm run test:navigation`    | Navigation UI              |
| `npm run test:checkout`      | Checkout UI                |
| `npm run lint`               | ESLint                     |
| `npm run format`             | Форматирование Prettier    |
| `npm run format:check`       | Проверка форматирования    |
| `npx playwright show-report` | Открытие Playwright Report |