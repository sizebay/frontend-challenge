# Sizebay Frontend Challenge - Todo List

Aplicação de lista de tarefas desenvolvida como parte do desafio técnico frontend da Sizebay.

## 🚀 Como Executar

```bash
# Instalar dependências
pnpm install

# Iniciar aplicação em desenvolvimento
pnpm start

# Build de produção
pnpm build

# Executar testes unitários
pnpm test

# Executar testes E2E
pnpm test:e2e

# Executar testes E2E em modo interativo
pnpm test:e2e:ui

# Executar Storybook
pnpm storybook
```

## 🛠️ Tecnologias

- **React 19.2** + **TypeScript 5.9**
- **Tailwind CSS 4.2** - Estilização com design tokens
- **clsx 2.1.1** - Composição dinâmica de classes
- **Jest 30.2** + **React Testing Library 16.3** - Testes unitários e de integração
- **Playwright 1.58** - Testes E2E com browser real
- **Storybook 10.2** - Documentação de componentes
- **Vite 7.3** - Build tool
- **PNPM** - Gerenciador de pacotes

## 📁 Estrutura

```
src/
  components/          # Componentes React
    ComponentName/
      index.tsx              # Implementação
      ComponentName.test.tsx # Testes unitários
      ComponentName.stories.tsx # Documentação Storybook
  contexts/            # Context API (gerenciamento de estado)
  hooks/               # Custom Hooks
  utils/               # Funções utilitárias
  types/               # Definições de tipos TypeScript
  constants/           # Design tokens e valores fixos
e2e/                   # Testes end-to-end (Playwright)
```

## ✅ Funcionalidades

- ✅ CRUD completo de tarefas
- ✅ Filtros (All, Active, Completed) com toggle
- ✅ Busca em tempo real
- ✅ Persistência em localStorage
- ✅ Barra de progresso com confete ao 100%
- ✅ Design responsivo (mobile 341px + desktop 800px)
- ✅ Edição inline (double-click)
- ✅ Skeleton loading states
- ✅ Error Boundary
- ✅ Acessibilidade completa (ARIA labels, keyboard navigation)

## 🧪 Estratégia de Testes

### **E2E Tests (Playwright)**

Validam fluxos completos de usuário em browser real:

- ✅ Adicionar e completar tarefas
- ✅ Filtrar por status (completed/active)
- ✅ Buscar tarefas
- ✅ Editar título
- ✅ Deletar tarefas
- ✅ Validar input vazio
- ✅ Persistência após reload

### **Unit Tests (Jest + RTL)**

Focam em comportamento e acessibilidade, não implementação:

- ✅ Lógica de estado (TaskContext)
- ✅ Validações de formulário (TaskForm)
- ✅ Atributos ARIA (ProgressBar)
- ✅ Utils de storage (localStorage)
- ✅ Custom hooks (useTaskEdit)

**Comandos:**

```bash
pnpm test              # Unit tests
pnpm test:e2e          # E2E tests headless
pnpm test:e2e:ui       # E2E tests interactive
pnpm test:coverage     # Coverage report
```

## 📚 Documentação

- **10 componentes** documentados no Storybook
- Múltiplas variações e estados por componente
- Controles interativos para testar props
- Acessível em: `http://localhost:6006` (após `pnpm storybook`)

## 🔗 Links

- [Design UI/UX](https://xd.adobe.com/view/1dd85ae3-466a-46b4-8d38-f1c054d42ef4-488b/)
- [Especificação Completa](./mid-level.md)

---

**Desenvolvido por Allan Micuanski para o desafio técnico da Sizebay**
