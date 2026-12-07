# 🌀 Vortex

Protótipo do app Vortex — super app de lifestyle (treino, rotina, comunidade, serviços locais e bem-estar). Identidade visual preto + dourado. Assistente de IA: **Lyra**. Tagline: **Live in Motion**.

Este projeto é o protótipo visual em React, pronto pra ser aberto, editado e evoluído com o **Claude Code**.

---

## Como rodar localmente

Pré-requisito: ter o **Node.js** instalado (versão 18 ou superior).

```bash
# 1. Entrar na pasta do projeto
cd vortex-app

# 2. Instalar as dependências
npm install

# 3. Rodar o servidor de desenvolvimento
npm run dev
```

Depois disso, abra o link que aparecer no terminal (geralmente `http://localhost:5173`) no navegador.

---

## Como usar com o Claude Code

1. Abra o terminal dentro da pasta `vortex-app`
2. Rode o comando `claude` para iniciar o Claude Code
3. Descreva a feature que quer construir ou ajustar — por exemplo:
   - *"Adicione um sistema de autenticação real com backend em Flask"*
   - *"Crie a tela de chat entre usuários"*
   - *"Conecte o login a um banco de dados"*
4. Claude Code vai trabalhar direto nos arquivos deste projeto

Como o protótipo inteiro já está estruturado em componentes (veja abaixo), é fácil pedir ajustes pontuais sem precisar reescrever tudo.

---

## Estrutura do projeto

```
vortex-app/
├── src/
│   ├── App.jsx       ← protótipo completo (todas as telas e componentes)
│   └── main.jsx      ← ponto de entrada do React
├── index.html
├── package.json
└── vite.config.js
```

### O que tem dentro do `App.jsx`

| Componente | Descrição |
|---|---|
| `LoginScreen` | Tela de login/cadastro com logo e tagline |
| `HomeTab` | Vortex Score, treino do dia, suplementos, rolê |
| `TreinoTab` | Plano semanal + janela de execução guiada de exercícios |
| `ExerciseModal` | Modal com instruções de execução por exercício |
| `ComunidadeTab` | Grupos, feed social, sistema de seguir/seguindo |
| `ServicosTab` | Marketplace de prestadores de serviço com filtro por raio |
| `PerfilTab` | Perfil do usuário, sistema de níveis (Bronze → Diamante), galeria |
| `TierBadge` | Badge visual do nível do usuário baseado em seguidores |

---

## Identidade visual

| Elemento | Valor |
|---|---|
| Fundo principal | `#080808` |
| Superfície | `#101010` |
| Dourado principal | `#C9A84C` |
| Dourado claro | `#E2C97E` |
| Texto principal | `#F5F0E8` |

---

## Próximas features planejadas (ainda não implementadas no protótipo)

- Onboarding com a assistente **Lyra** (voz + quiz de personalidade)
- Chat entre usuários (tempo real via WebSockets)
- Assistente de IA para organização de receitas médicas
- Posts efêmeros (nome ainda não definido — em estudo)
- Restrição de criação de grupos para usuários Premium
- Sistema de indicação (indicar 10 amigos = 1 mês Premium grátis)

> Consulte o documento `Vortex_Documento_Mestre.docx` para o contexto completo do produto, modelo de negócio e roadmap técnico.
