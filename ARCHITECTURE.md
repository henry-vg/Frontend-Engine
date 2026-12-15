# Arquitetura

## Aplicação independente

O repositório é uma aplicação React convencional na raiz e serve como template completo. Código, configuração, testes e instruções do Codex partem juntos de uma versão conhecida. Cada aplicação controla sua evolução. O ganho é ter um único caminho para iniciar um projeto. O custo é que as cópias divergem ao longo do tempo. Quando uma mudança da base trouxer benefício a um projeto existente, compare as revisões relevantes e adapte a mudança naquele projeto com assistência do Codex.

A fundação, o conhecimento, o trabalho do Codex e a verificação são responsabilidades atendidas pela aplicação, pelas instruções versionadas e pelas ferramentas existentes. Decisões explícitas do produto prevalecem sobre as convenções da base. Prefira composição e recursos nativos, e introduza abstrações quando houver um problema concreto que justifique mantê-las.

## Stack e limites

| Responsabilidade            | Escolha e momento de adoção                                                                                                                                                                                                                                                                                                                         |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aplicação                   | React, TypeScript estrito, MUI com Emotion e Vite. A SPA é adequada ao recorte de hospedagem estática, com APIs externas quando necessárias.                                                                                                                                                                                                        |
| Ambiente e qualidade básica | Node 24 LTS no desenvolvimento e no CI, npm com lockfile versionado, ESLint, Prettier, verificação de tipos e build. Usar `npm ci` para instalações reproduzíveis.                                                                                                                                                                                  |
| Navegação                   | React Router em modo declarativo quando houver navegação entre rotas. O host da SPA deve servir o `index.html` nas URLs de páginas para permitir acesso direto e recarga.                                                                                                                                                                           |
| Dados e formulários         | `fetch` para integrações e MSW quando houver necessidade de mocks HTTP. TanStack Query quando cache e invalidação precisarem de coordenação. React Hook Form para formulários complexos, Zod para validação em runtime quando necessária e Zustand quando o estado compartilhado justificar. Usar OpenAPI como fonte de contrato quando disponível. |
| Verificação                 | Vitest para lógica e integração, React Testing Library para comportamento de componentes, Playwright Test para fluxos em navegador, axe para checagens automatizadas de acessibilidade e GitHub Actions para executar as verificações reproduzíveis. Cada ferramenta entra com seu primeiro uso concreto.                                           |

Sites que exigirem HTML por rota para indexação ou compartilhamento podem adotar pré-renderização, com React Router em Framework Mode como primeira opção a avaliar. SSR passa a fazer sentido quando a resposta HTML depender de dados por requisição e a hospedagem suportar o runtime. A escolha fica a cargo da aplicação que tiver esse requisito. [Estratégias de renderização do React Router](https://reactrouter.com/start/framework/rendering)

A configuração inicial usa TypeScript 6.0 porque o typescript-eslint instalado aceita versões abaixo de 6.1. Revise essa faixa quando a ferramenta de lint oferecer suporte a uma versão mais recente do TypeScript.

## Organização e testes

Use inglês em nomes de arquivos, diretórios, identificadores, comentários de código, chaves de tradução, testes e skills. Os documentos canônicos podem ser escritos em português.

Comece com poucos arquivos em `src/`. `main.tsx` inicializa o React e os providers, `App.tsx` reúne a estrutura compartilhada e as rotas, e `theme.ts` é um ponto de partida para o tema. Use `pages/` para entradas de rota, `features/` quando uma capacidade do produto ganhar corpo e `components/` para peças compartilhadas entre áreas. Mantenha componentes, hooks, tipos e operações de API específicos próximos à feature que os usa. Crie os diretórios à medida que houver conteúdo.

- Mantenha testes unitários, de componentes, de hooks e de integração de uma feature junto ao código correspondente, com sufixo `.test.ts` ou `.test.tsx`.
- Coloque E2E em `tests/e2e/`, com sufixo `.spec.ts`, e configure o Playwright Test para descobrir somente essa suíte.
- Use `tests/integration/` para integrações transversais quando houver necessidade. O Vitest cobre os testes de `src/` e, quando existir, de `tests/integration/`, excluindo `tests/e2e/`. Execute as suítes por comandos distintos no projeto e no CI. Inicie o Vite e os mocks de navegador apenas nas execuções que precisarem deles.

Teste comportamento observável e estados relevantes, como carregamento, sucesso, vazio e erro. Combine as checagens automatizadas de acessibilidade com revisão de foco, teclado e layout renderizado quando a mudança afetar a experiência de uso.

## Identidade visual e integração

MUI fornece componentes e mecanismos de tema. A identidade visual vem da intenção de cada produto e orienta sua tipografia, composição, contraste e ritmo. Cada aplicação expressa essas escolhas com `createTheme` e `ThemeProvider`. Use paleta, espaçamento, breakpoints, variantes e overrides nativos para decisões recorrentes. Use `sx` para ajustes locais e composição React ou `styled` para peças reutilizáveis. Componentes próprios fazem sentido quando o comportamento ou o layout do produto justificarem. [Tematização do MUI](https://mui.com/material-ui/customization/theming/)

A identidade Survey é um segundo tema MUI, escolhido no ponto de entrada por `VITE_VISUAL_IDENTITY=survey`. Ela altera tipografia, densidade, superfícies e composição com overrides nativos do MUI. As duas identidades usam a mesma árvore React e o mesmo fluxo de registros. Aplicações derivadas podem adotar apenas o próprio tema.

O fluxo dos registros usa `fetch` e solicita `field-records.json` a partir de `/api` por padrão. `VITE_API_BASE_URL` permite apontar para outra base pública. A resposta é uma lista de registros com identificador, tipo, data e distância. A aplicação valida esses campos antes de exibi-los. `VITE_API_MODE=mock` habilita MSW no desenvolvimento, com o worker pronto antes da renderização. O plugin oficial do MSW para Vite serve o worker durante o desenvolvimento. O build usa HTTP e a fixture estática demonstra esse caminho. Variáveis `VITE_*` são públicas. A compatibilidade com uma API real precisa ser validada quando houver acesso. [Ambientes do Vite](https://vite.dev/guide/env-and-mode), [MSW no navegador](https://mswjs.io/guides/integrations/browser)

## Internacionalização

Use i18next e react-i18next desde a fundação. A configuração vive em `src/i18n.ts` e os recursos locais, inicialmente `en.json` e `pt-BR.json`, em `src/locales/`. Os componentes consomem chaves semânticas em inglês via `useTranslation` e usam `Trans` quando o texto precisa preservar marcação React. Inclua nos recursos títulos, mensagens, labels, placeholders, tooltips, textos alternativos e metadados.

O detector oficial usa a preferência local e então os idiomas do navegador. Inglês é o fallback para idiomas sem suporte e traduções ausentes. A troca em runtime atualiza o atributo `lang`, o título e a descrição da página. Cada aplicação pode ajustar os idiomas e a detecção em `src/i18n.ts`.

Use interpolação e pluralização do i18next quando o texto depender de valores ou contagens. Use `Intl` com o locale ativo para formatar datas, números e moedas. Valores exibidos de APIs e conteúdo escrito pelos usuários mantêm sua origem. Mensagens de interface associadas a esses dados usam os recursos de tradução. [Opções do i18next](https://www.i18next.com/overview/configuration-options), [react-i18next](https://www.i18next.com/react/latest/usetranslation-hook)

## Conhecimento e trabalho com o Codex

- O `AGENTS.md` da raiz reúne instruções que valem em toda sessão e aponta para o README, onde ficam os comandos. Cada aplicação acrescenta contexto próprio, como restrições do produto e links para tema, contratos e decisões. Valores que o código já expressa ficam no código. [Instruções de projeto do Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- As skills em `.agents/skills/<name>/SKILL.md` descrevem procedimentos reutilizáveis. `review-interface` registra como avaliar a interface renderizada, refinar o que for necessário e verificar o resultado com evidências visuais. As skills seguem o formato Agent Skills e pertencem ao trabalho de desenvolvimento. [Skills do Codex](https://learn.chatgpt.com/docs/build-skills)
- Use o procedimento mais curto que permita entender, implementar e verificar a mudança. Recorra a planejamento ou protótipo quando houver uma decisão relevante em aberto. Em projetos existentes, leia o código, as verificações e as convenções locais antes de transferir qualquer prática da base.
