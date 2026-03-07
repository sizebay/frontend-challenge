# Sizebay Frontend Challenge - Todo List

Aplicação de lista de tarefas desenvolvida como parte do desafio técnico frontend da Sizebay.

## 🚀 Como Executar

```bash
# Instalar dependências
pnpm install

# Iniciar aplicação
pnpm start

# Executar testes
pnpm test

# Iniciar Storybook
pnpm storybook
```

## 🛠️ Tecnologias

- **React 19.2** + **TypeScript 5.9**
- **Tailwind CSS 4.2** - Estilização com design tokens
- **clsx 2.1.1** - Composição dinâmica de classes
- **Jest 30.2** + **React Testing Library 16.3** - Testes (84% coverage)
- **Storybook 10.2** - Documentação de componentes
- **Vite 7.3** - Build tool
- **PNPM** - Gerenciador de pacotes

## 📁 Estrutura

```
src/
  components/          # Componentes React
    ComponentName/
      index.tsx
      ComponentName.test.tsx
      ComponentName.stories.tsx
  contexts/            # Context API
  hooks/               # Custom Hooks
  utils/               # Funções utilitárias
  types/               # Definições de tipos
```

## ✅ Funcionalidades

- ✅ CRUD completo de tarefas
- ✅ Filtros (All, Active, Completed)
- ✅ Busca em tempo real
- ✅ Persistência em localStorage
- ✅ Barra de progresso com confete ao 100%
- ✅ Design responsivo (mobile 341px + desktop 800px)
- ✅ Double-click para editar
- ✅ Skeleton loading states
- ✅ Error Boundary
- ✅ Acessibilidade (ARIA labels)

## 🧪 Testes

- **133 testes** implementados
- **84% de cobertura** (statements, branches, functions, lines)
- Cobertura completa de componentes, contexts e utils

## 📚 Documentação

- **10 componentes** documentados no Storybook
- Múltiplas variações e estados por componente
- Controles interativos para testar props

## 🔗 Links

- [Design UI/UX](https://xd.adobe.com/view/1dd85ae3-466a-46b4-8d38-f1c054d42ef4-488b/)
- [Especificação Completa](./mid-level.md)

---

**Desenvolvido por Allan Micuanski para o desafio técnico da Sizebay**
