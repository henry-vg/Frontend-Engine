# Frontend-Engine

Frontend-Engine é um template de aplicação React para criar e manter frontends com o Codex. Seu objetivo é reduzir o esforço de explicar convenções, localizar código e verificar mudanças, preservando a qualidade visual, funcional e técnica de cada aplicação.

A base usa React, TypeScript, Material UI e Vite. Cada projeto criado a partir dela tem seu próprio código, tema, dependências e ciclo de manutenção. Um desenvolvedor pode executar, testar e modificar a aplicação com as ferramentas usuais de frontend. O Codex participa do desenvolvimento e da revisão.

## Desenvolvimento local

Use Node 24 LTS (24.15 ou superior na linha 24) e o npm que vem com ele. A página de referência, **Field Journal** em inglês e **Caderno de Campo** em português, mostra como aplicar um tema próprio à base React e MUI. O seletor no cabeçalho troca o idioma imediatamente e guarda a preferência no navegador.

```sh
npm ci
npm run dev
```

Abra <http://localhost:5173> ou use o endereço exibido pelo Vite se a porta estiver ocupada.

| Comando                | Uso                                                    |
| ---------------------- | ------------------------------------------------------ |
| `npm run typecheck`    | Verifica os tipos do código e da configuração do Vite. |
| `npm run lint`         | Executa o ESLint.                                      |
| `npm run format:check` | Confere a formatação.                                  |
| `npm run format`       | Aplica a formatação com Prettier.                      |
| `npm test`             | Executa a suíte Vitest.                                |
| `npm run test:e2e`     | Executa os fluxos em Chromium e a análise com axe.     |
| `npm run build`        | Gera a aplicação em `dist/`.                           |
| `npm run preview`      | Serve localmente o último build produzido.             |

Para repetir uma captura local, instale o Chromium headless do Playwright e execute o comando de captura com o Vite rodando. O diretório `artifacts/` é reservado a resultados locais e fica fora do Git.

```sh
PLAYWRIGHT_SKIP_BROWSER_GC=1 npx playwright install chromium --only-shell
mkdir -p artifacts/visual
npx playwright screenshot --viewport-size="390,844" --full-page http://localhost:5173 artifacts/visual/mobile.png
```

## Registros e identidade visual

`npm run dev` usa a identidade editorial e carrega os registros por HTTP a partir de `public/api/field-records.json`. A fixture demonstra o contrato da listagem. Para comparar, pare o servidor e execute uma das variantes abaixo. As duas configurações podem ser combinadas.

```sh
VITE_API_MODE=mock npm run dev
VITE_VISUAL_IDENTITY=survey npm run dev
```

`VITE_API_BASE_URL` permite fornecer outra base HTTP que sirva `field-records.json` com o mesmo contrato. Use `VITE_VISUAL_IDENTITY=survey npm run build` para gerar o build com a identidade alternativa.

Depois de instalar o Chromium conforme o comando acima, execute `npm run test:e2e`. O Playwright abre um Vite com MSW e um preview do build Survey com a resposta HTTP estática. No Linux, se faltarem bibliotecas do sistema para executar o Chromium, use `npx playwright install chromium --with-deps --only-shell`, como no [workflow do GitHub Actions](.github/workflows/ci.yml).

Cada registro tem um link próprio, como [`/records/ATL-014`](http://localhost:5173/records/ATL-014) na configuração padrão. Ao hospedar o build, sirva o `index.html` para URLs de detalhes e preserve o acesso aos arquivos estáticos e à API.

## Revisão visual com o Codex

Em uma sessão nova aberta na raiz, use `$review-interface` para revisar uma interface renderizada. Informe a tela ou o fluxo e o que deseja verificar. A skill reúne o procedimento de captura, inspeção e revalidação em [SKILL.md](.agents/skills/review-interface/SKILL.md).

## Como usar o template

Após a publicação do template, escolha **Use this template → Create a new repository** no GitHub. Clone a cópia e abra sua raiz em uma nova sessão do Codex. O novo repositório tem histórico próprio. [Documentação do GitHub](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)

- Defina o nome no `package.json` e atualize o lockfile. Troque os textos e metadados em `src/locales/`, a imagem em `src/assets/`, o rodapé em `src/App.tsx` e a cor em `index.html`. A identidade visual parte de `src/theme.ts` e `src/styles.css`.
- Substitua a página inicial e as rotas de demonstração em `src/App.tsx`, a funcionalidade em `src/features/field-records/` e seus dados em `public/api/field-records.json` e `src/mocks/handlers.ts`. Se o produto usar um único tema ou dispensar mocks, ajuste `src/main.tsx`, `src/surveyTheme.ts` e `vite.config.ts` conforme o caso.
- Substitua os testes demonstrativos pelos fluxos do produto. Ajuste os servidores em `playwright.config.ts` se o CI da aplicação passar a exercitar outros modos.
- Atualize o README, a arquitetura e o `AGENTS.md` para refletir o propósito e as convenções do produto. Remova `IMPLEMENTATION_PLAN.md` da cópia, pois ele acompanha a construção deste template.

Em um frontend existente, adote somente as instruções ou skills que ajudem na tarefa, seguindo a arquitetura e as ferramentas daquele projeto.

## Documentação

- [Arquitetura](ARCHITECTURE.md) descreve as escolhas técnicas e as convenções da base.
- [Plano de implementação](IMPLEMENTATION_PLAN.md) acompanha as cinco etapas de desenvolvimento do Frontend-Engine.
