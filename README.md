# 📌 Desafio Técnico – Preço Justo

Aplicação **Angular** construída como parte do desafio técnico para gerenciar **Posts e Comentários** consumindo a API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts).

O projeto demonstra domínio de **Angular (standalone, feature folders, signals, RxJS, interceptors, roteamento)**, boas práticas de código, acessibilidade e integração com API.

---

## 🚀 Requisitos Implementados

- [x] Consumo da API pública `https://jsonplaceholder.typicode.com/posts`
- [x] CRUD completo de **Posts** (Create/Read/Update/Delete)
- [x] Modal acessível para editar título e corpo do Post
- [x] Confirmação antes de excluir um Post
- [x] CRUD de **Comentários** relacionados a cada Post
- [x] Exibição de comentários na página de detalhes do Post
- [x] Cache in-memory para Posts/Comentários com atualizações otimistas e rollback em caso de erro
- [x] Tabela de Posts com:
  - Paginação
  - Ordenação
  - Busca (título/corpo)
- [x] Tratamento de estados de carregamento e erro (spinners, mensagens amigáveis)
- [x] Layout responsivo e estilizado com **Tailwind CSS**
- [x] Acessibilidade básica:
  - Foco no teclado
  - Rótulos e `aria-*`
  - Navegação de modal
- [x] Estrutura organizada em **feature folders**
- [x] Uso de **Signals** e **RxJS**
- [x] Interceptor para tratamento de erros
- [x] Roteamento com:
  - `/posts` → listagem
  - `/posts/:id` → detalhes do post + comentários

---

## 🛠️ Tecnologias Utilizadas

- [Angular CLI](https://github.com/angular/angular-cli) versão 20.3.0 (standalone components + signals)
- [RxJS](https://rxjs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)

---

## 📂 Estrutura de Pastas

```bash
src/app/
  types/
  core/
    interceptors/
    services/
  shared/
    components/
      .../
      ui/
    services/
  features/
    .../
      pages/
      components/
```

## ▶️ Como Rodar o Projeto

### Pré-requisitos

- Node.js ^20.19.0

### Instalação

```bash
git clone https://github.com/matheusboliveir/desafio-preco-justo.git
cd preco-justo
npm install
```

### Rodando a aplicação

```bash
  ng serve
```

ou

```bash
  npm start
```

## 📐 Decisões de Arquitetura & Trade-offs

### Signals + RxJS:

Optei por usar signals onde simplifica o reativo local (ex.: modal aberto, debounce de input) e RxJS onde há fluxo assíncrono com a API (CRUD, cache in-memory).

### Cache otimista:

Implementado em serviço in-memory (BehaviorSubject) com rollback em caso de erro da API.

### Acessibilidade:

Modal com role="dialog", aria-modal, foco no teclado, escape para fechar e trap de foco.

### Interceptores:

Tratamento de erros para mostrar automaticamente para usuario a mensagem com tratamento especial de mensagem caso erro 404, interceptor de loading para evitar fazer manualmente em cada requisição.

### Feature folders:

Organização clara, facilita escalabilidade.

## 🌐 Deploy

Aplicação foi publicada na Vercel: [Demo Online](https://desafio-preco-justo.vercel.app/)
