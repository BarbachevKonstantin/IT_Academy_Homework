# IT_Academy_Homework
1. Как установить зависимости:
    npm install

2. Как запустить все тесты:
    npm test
    или
    npx playwright test

3. Как запустить тесты в headed mode:
    npx playwright test --headed
    Либо в файле playwright.config.js раскомментировать строку headless: false, чтобы все тесты запускались в "оконном" режиме.

4. Как открыть HTML report:
    npx playwright show-report

5. Как обновить screenshot snapshots:
    npx playwright test --update-snapshots
    
6. Краткое описание структуры проекта. 
    Проект содержит автоматизированные тесты для проверки функциональности TodoMVC с использованием Playwright. Структурирование позволяет отделить логику взаимодействия со страницей от тестовых сценариев, что упрощает поддержку и расширение тестов.

    Основная структура:
    project/
    │
    ├── tests/ # Тестовые сценарии
    │ └── todomvc.spec.js # Проверки функциональности приложения TodoMVC
    │
    ├── fixtures/ # Фикстуры
    │ ├── todofixture.js # 
    │
    ├── pages/ # Page Object классы
    │ ├── TodoPage.js # Общие действия со страницей TodoMVC
    │
    ├── components
    │ ├── TodoHeader.js # Работа с верхней частью страницы, добавление задач
    │ ├── TodoList.js # Работа со списком задач
    │ └── TodoFooter.js # Работа с фильтрами и очисткой задач
    │
    ├── test-data/ # Тестовые данные
    │ └── todos.js #  Тестовые данные для запуска тестов
    │
    ├── playwright.config.js # Конфигурация Playwright
    ├── package.json # Зависимости и npm-скрипты проекта
    └── storageState.json # Сохранённое состояние браузера 

