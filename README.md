# JC Montagem — Site Oficial

Site profissional para a **JC Montagem**, empresa de montagem e desmontagem de móveis em Pernambuco.

## Stack Técnica

| Tecnologia   | Versão          | Uso                 |
| ------------ | --------------- | ------------------- |
| Next.js      | 14 (App Router) | Framework principal |
| TypeScript   | 5               | Tipagem estática    |
| Tailwind CSS | 3               | Estilização         |
| Drizzle ORM  | latest          | ORM para PostgreSQL |
| PostgreSQL   | 16              | Banco de dados      |
| NextAuth.js  | v5              | Autenticação admin  |
| Zod          | latest          | Validação de dados  |

## Configuração Inicial

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env.local
# Edite .env.local com suas configurações
```

### 3. Configurar banco de dados PostgreSQL

```bash
# Crie o banco de dados
createdb jcmontagem

# Gere as migrations
npm run db:generate

# Execute as migrations
npm run db:migrate

# Defina SEED_ADMIN_EMAIL e SEED_ADMIN_PASSWORD no ambiente antes de popular os dados iniciais
npm run db:seed
```

### 4. Iniciar em desenvolvimento

```bash
npm run dev
```

## Painel Administrativo

URL: http://localhost:3000/admin/login

As credenciais do administrador são definidas por SEED_ADMIN_EMAIL e SEED_ADMIN_PASSWORD no ambiente ao executar o seed. Use uma senha forte e mantenha-a fora do repositório.

## Deploy com Docker

```bash
cp .env.example .env.production
docker-compose up -d
docker-compose exec app npm run db:migrate
docker-compose exec -e SEED_ADMIN_EMAIL="$SEED_ADMIN_EMAIL" -e SEED_ADMIN_PASSWORD="$SEED_ADMIN_PASSWORD" app npm run db:seed
```

## Scripts

| Script                | Descrição                   |
| --------------------- | --------------------------- |
| `npm run dev`         | Servidor de desenvolvimento |
| `npm run build`       | Build de produção           |
| `npm run db:generate` | Gerar migrations            |
| `npm run db:migrate`  | Executar migrations         |
| `npm run db:seed`     | Popular banco               |
| `npm run db:studio`   | Drizzle Studio              |

---

Desenvolvido para JC Montagem — 2025

## Estado da revisão

Este repositório é uma importação do snapshot local, não uma validação de produção.

- Confirme avaliações e estatísticas estáticas antes de colocar o site no ar; o portfólio ainda usa placeholders.
- A página de montadores foi testada sem PostgreSQL e usa fallback para fotos. Teste a integração com o banco e os fluxos dependentes dele em um ambiente configurado.
- Revise as credenciais existentes e a configuração de produção antes do deploy.
