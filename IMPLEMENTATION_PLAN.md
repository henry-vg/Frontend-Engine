# Plano de implementação

Este plano acompanha a construção do Frontend-Engine. As convenções duráveis estão na [arquitetura](ARCHITECTURE.md). Na adaptação inicial de uma aplicação derivada, remova este arquivo da cópia.

## 1. Fundação e viabilidade visual

Criar a aplicação de referência na raiz, com uma página pequena, tema inicial e comandos npm de desenvolvimento, typecheck, lint, formatação e build. Adicionar um `AGENTS.md` mínimo com as convenções e verificações essenciais. Documentar no README os comandos disponíveis.

Fazer uma prova curta no Codex do VS Code. Executar a aplicação no Vite local, abrir a página em Chromium headless com o comando de captura do Playwright e examinar os PNGs com `view_image`. Usar a CLI de `@playwright/test`, que será reaproveitada no E2E. Capturar a interface em desktop e mobile, identificar uma oportunidade concreta de correção ou refinamento, ajustar o código e comparar novas capturas nas mesmas dimensões. [Captura do Playwright](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/cli/program.ts), [leitura de imagens no Codex](https://learn.chatgpt.com/docs/config-file/config-reference#featuresview_image)

**Aceite.** Uma cópia limpa instala com `npm ci`, inicia a aplicação e passa em typecheck, lint e build. O Codex apresenta o que observou nas imagens antes e depois e verifica o efeito da mudança nos dois tamanhos de tela. A fundação mantém o código e os nomes técnicos em inglês e oferece a interface em inglês e português brasileiro, com troca em runtime, persistência e revisão visual nos dois idiomas.

## 2. Design, dados e qualidade

Exercitar um fluxo pequeno com dados e duas identidades visuais distintas. Introduzir MSW, as verificações de comportamento e o primeiro E2E em Chromium. Configurar as suítes conforme a organização híbrida definida na arquitetura. Usar GitHub Actions para reproduzir essas verificações.

**Aceite.** A interface assume as duas identidades sem reescrever a lógica do fluxo. A mudança entre mock e HTTP compatível acontece por configuração. Os testes cobrem os estados relevantes e o E2E verifica o fluxo principal. Verificar teclado, foco e acessibilidade. Se ainda não houver uma API autorizada, uma resposta estática servida via HTTP pode demonstrar o caminho de rede. A validação do contrato real fica para quando houver acesso à API.

O fluxo de referência é a listagem de registros da costa. O Playwright exercita o modo editorial com MSW e o build Survey com o JSON estático via HTTP. O workflow remoto pode ser validado após a publicação.

## 3. Instruções e skills

Consolidar o `AGENTS.md` a partir do uso da aplicação e registrar na skill `review-interface` o fluxo comprovado na Etapa 1. Usar uma sessão nova para verificar se as instruções de projeto são carregadas e se a skill é encontrada quando pertinente.

**Aceite.** Uma solicitação comum em linguagem natural resulta em uma mudança coerente com as convenções do projeto e acompanhada da verificação pertinente.

## 4. Uso cotidiano

Adicionar uma página ou ajustar uma interface a partir de uma solicitação em linguagem natural com referência visual. Usar protótipo navegável se houver uma escolha de interação ou design que compense explorar.

**Aceite.** A entrega respeita a identidade visual da aplicação, cumpre o comportamento solicitado e apresenta evidências proporcionais à mudança, incluindo inspeção no navegador.

## 5. Homologação e consolidação

Criar uma aplicação pelo template completo e fazer uma alteração localizada em um frontend React existente. Na aplicação derivada, adaptar a documentação e remover este plano. Usar a experiência para ajustar o template e as instruções onde houver atrito real.

**Aceite.** A aplicação nova instala, testa e compila com ferramentas convencionais. A mudança no projeto existente respeita os padrões locais e passa nas verificações pertinentes. Uma nova sessão consegue retomar o trabalho usando o contexto do repositório.
