# Frontend-Engine

- Siga as convenções de [ARCHITECTURE.md](ARCHITECTURE.md) e os comandos de [README.md](README.md).
- Use Node 24 LTS e npm. Atualize o `package-lock.json` quando alterar dependências.
- Mantenha a aplicação React convencional. Organize o código perto da funcionalidade que o usa e introduza abstrações quando houver uma necessidade concreta.
- Use inglês em arquivos, diretórios, identificadores, comentários de código, chaves de tradução, nomes e descrições de testes e nomes de skills. A documentação pode permanecer em português.
- Coloque todo texto de interface, inclusive metadados e nomes acessíveis, nos recursos em `src/locales/`. Use i18next e react-i18next diretamente, com interpolação e pluralização nativas quando necessárias e `Intl` com o locale ativo para formatos regionais.
- Use o tema e a composição do MUI para expressar a identidade do produto. Preserve os comportamentos nativos de navegação e teclado.
- Ao mudar código, execute `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test` e `npm run build`. Execute `npm run test:e2e` para verificar os fluxos em Chromium. Mantenha testes de feature próximos ao código e specs E2E em `tests/e2e/`.
- Quando mudar a interface, inspecione o resultado renderizado em desktop e mobile nos dois idiomas.
