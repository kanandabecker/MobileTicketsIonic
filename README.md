
# 🏥 MobileTicketsIonic

**Sistema mobile de controle de atendimento em filas de laboratórios médicos**

[![Ionic](https://img.shields.io/badge/Ionic-8.0-3880FF?style=for-the-badge&logo=ionic&logoColor=white)](https://ionicframework.com)
[![Angular](https://img.shields.io/badge/Angular-20.0-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Capacitor](https://img.shields.io/badge/Capacitor-7.0-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)](https://capacitorjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

> 🎓 Projeto acadêmico da disciplina de Mobile — **UNINASSAU 2026**

---

## 📖 Sobre o Projeto

O **MobileTicketsIonic** simula um sistema completo de gestão de senhas de atendimento (*ticket system*) para laboratórios médicos. O sistema controla três tipos de senha com prioridades distintas, exibe um painel de chamados em tempo real e gera relatórios diários e mensais com estatísticas de atendimento.

O projeto foi desenvolvido como evolução da Fase 1, agora com interface mobile completa em Ionic, estrutura de abas, service Angular para gerenciamento de estado e regras de negócio implementadas conforme especificação do cliente.

---

## 📱 Telas do Projeto

### 🎟️ Aba 1 — Emissão de Senha
> O cliente aciona o totem para escolher o tipo de atendimento e recebe o número da sua senha gerado automaticamente no formato `YYMMDD-PPSQ`.

![Tela de emissão de senha](docs/screenshots/EmitirSenha.png)

---

### 📺 Aba 2 — Painel de Chamados
> A atendente aciona o sistema para chamar a próxima senha. O painel exibe a senha atual sendo chamada, o guichê de destino e as 5 últimas senhas atendidas. Também mostra a quantidade de senhas aguardando por tipo.

![Painel de chamados](docs/screenshots/PainelChamados.png)

---

### 📊 Aba 3 — Relatórios
> Relatórios diários e mensais com quantitativo geral, por prioridade e detalhamento individual de cada senha (número, tipo, horário de emissão, horário de atendimento, guichê).

![Relatório diário e mensal](docs/screenshots/Relatórios.png)

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Papel |
|:---:|:---:|:---|
| 💙 Ionic Framework | ^8.0.0 | UI mobile e navegação |
| 🔴 Angular | ^20.0.0 | Framework principal |
| 🟦 TypeScript | ~5.8.0 | Linguagem principal |
| ⚡ Capacitor | ^7.0.0 | Integração nativa (Android/iOS) |
| 🅰️ Angular CLI | ~20.0.0 | Build e scaffolding |

---

## 🗂️ Arquitetura do Projeto

```
📦 MobileTicketsIonic/
├── 📁 src/
│   └── 📁 app/
│       ├── 📁 tab1/                  # 🎟️ Aba Emitir Senha
│       │   ├── tab1.page.ts
│       │   ├── tab1.page.html
│       │   ├── tab1.page.scss
│       │   ├── tab1.module.ts
│       │   └── tab1-routing.module.ts
│       ├── 📁 tab2/                  # 📺 Aba Painel de Chamados
│       │   ├── tab2.page.ts
│       │   ├── tab2.page.html
│       │   ├── tab2.page.scss
│       │   ├── tab2.module.ts
│       │   └── tab2-routing.module.ts
│       ├── 📁 tab3/                  # 📊 Aba Relatórios
│       │   ├── tab3.page.ts
│       │   ├── tab3.page.html
│       │   ├── tab3.page.scss
│       │   ├── tab3.module.ts
│       │   └── tab3-routing.module.ts
│       ├── 📁 tabs/                  # 🗂️ Navegação por abas
│       ├── 📁 services/
│       │   └── ticket.service.ts     # ⚙️ Toda a lógica de negócio
│       ├── app.module.ts
│       ├── app-routing.module.ts
│       └── app.component.ts
├── capacitor.config.ts
├── tsconfig.json
├── package.json
├── .gitignore
├── 📄 LICENSE
└── 📄 README.md
```

---

## ⚙️ Regras de Negócio Implementadas

### 🎫 Tipos de Senha

| Tipo | Descrição | Prioridade | ⏱️ TM (Tempo Médio) |
|:---:|:---|:---:|:---|
| 🔴 **SP** | Senha Prioritária | Alta — próximo guichê disponível | 15 min (±5 min aleatório) |
| 🟢 **SE** | Retirada de Exames | Média — após cada SP | <1 min (95%) ou 5 min (5%) |
| 🔵 **SG** | Senha Geral | Baixa — após SP e SE | 5 min (±3 min aleatório) |

### 🔄 Ordem de Chamada

```
🔴 [SP] → 🟢 [SE] ou 🔵 [SG] → 🔴 [SP] → 🟢 [SE] ou 🔵 [SG] → ...
```

Sempre que houver SP na fila, ela é chamada antes. Em seguida SE (se houver), depois SG.

### 🔢 Numeração das Senhas

Formato: `YYMMDD-PPSQ`

| Campo | Significado |
|:---:|:---|
| `YY` | Ano com 2 dígitos |
| `MM` | Mês com 2 dígitos |
| `DD` | Dia do mês com 2 dígitos |
| `PP` | Tipo da senha (SP, SG ou SE) |
| `SQ` | Sequência por prioridade — reinício diário |

**Exemplos:** `250605-SP001` · `250605-SE003` · `250605-SG012`

### 📋 Outras Regras

- 🕐 **Expediente:** 07h00 às 17h00 — emissões fora do horário são bloqueadas com aviso
- 🗑️ **Descarte:** 5% das senhas são descartadas aleatoriamente (simulando o cliente que não comparece — responsabilidade do AC)
- 📺 **Painel:** exibe apenas as 5 últimas senhas chamadas (nunca a próxima)
- 🪟 **Guichês:** 3 guichês disponíveis, qualquer um pode atender qualquer tipo de senha
- ⚡ **Senhas SE:** pelo atendimento ser muito rápido, são chamadas logo após uma SP

### 📈 Relatórios Gerados

- ✅ Quantitativo geral de senhas emitidas e atendidas
- 📊 Quantitativo por prioridade (SP, SE, SG)
- 🗒️ Detalhamento individual: número, tipo, data/hora de emissão, data/hora de atendimento, guichê
- ⚠️ Senhas não atendidas aparecem com campos de atendimento em branco
- 📅 Disponível nos períodos: **Diário** e **Mensal**

---

## 👥 Agentes do Sistema

| Ícone | Agente | Sigla | Papel |
|:---:|:---|:---:|:---|
| 🤖 | Agente Sistema | AS | Emite senhas e responde aos comandos da atendente |
| 👩‍💼 | Agente Atendente | AA | Aciona o sistema para chamar a próxima senha e realiza o atendimento no guichê |
| 🧑‍🤝‍🧑 | Agente Cliente | AC | Aciona o totem para emitir a senha e aguarda ser chamado no painel |

---

## 🚀 Como Executar

### ✅ Pré-requisitos

- Node.js ≥ 18
- npm ≥ 9
- Ionic CLI instalado globalmente

```bash
npm install -g @ionic/cli
```

### 📥 Instalação

```bash
# Clonar o repositório
git clone https://github.com/SEU_USUARIO/MobileTicketsIonic.git
cd MobileTicketsIonic

# Instalar dependências
npm install
```

### 🌐 Executar no navegador

```bash
ionic serve
```

Acesse: [`http://localhost:8100`](http://localhost:8100)

### 🤖 Build para Android

```bash
ionic cap add android
ionic cap sync
ionic cap open android
```

### 🍎 Build para iOS *(requer macOS)*

```bash
ionic cap add ios
ionic cap sync
ionic cap open ios
```

---

## 🏗️ Configuração do Projeto

Criado com os parâmetros exatos exigidos pela disciplina:

```bash
ionic start MobileTicketsIonic tabs \
  --type=angular \
  --capacitor
# Resposta: "Would you like to use standalone components?" → No (ngModules)
```

---

## 📜 Histórico de Versões

| Versão | Data | Descrição |
|:---:|:---:|:---|
| 1.0 | 01/05/2022 | Versão inicial do relato |
| 2.0 | 24/08/2022 | Correções no texto e mudanças de leiaute |
| 3.0 | 07/02/2023 | Correções no texto e mudanças de leiaute |
| 4.0 | 01/04/2024 | Correções no texto e mudanças de leiaute |
| 5.0 | 19/06/2025 | Correções no texto e mudanças de leiaute |
| 6.0 | 05/06/2026 | 🚀 Fase 2 — implementação mobile com Ionic + Angular 20 |

---

## 📄 Licença

Distribuído sob licença MIT. Veja o arquivo [`LICENSE`](LICENSE) para mais detalhes.

---

## 👩🏼 Autora

Feito por **Kananda Eloisa Becker Moreira** — `01349902`

🎓 UNINASSAU — Disciplina de Mobile, 2026