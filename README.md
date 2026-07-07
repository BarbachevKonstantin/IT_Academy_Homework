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