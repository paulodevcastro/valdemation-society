# Valdemation Society

Estrutura inicial da plataforma Valdemation Society, organizada como monorepo npm:

- `client/`: interface React + TypeScript + Vite.
- `server/`: API Node.js + Express + TypeScript.
- PostgreSQL local via Docker Compose.
- `PLANEJAMENTO.md`: visão do produto e escopo funcional.

## Requisitos

- Node.js 22.12 ou superior e npm.
- Docker Desktop com Docker Compose para executar o PostgreSQL local.

## Preparar o Docker Desktop

1. Abra o Docker Desktop e aguarde o indicador informar que o engine está em execução.
2. Em **Settings > General**, deixe habilitado o engine baseado em WSL 2 (recomendado no Windows).
3. Use o modo **Linux containers**, necessário para a imagem `postgres:17-alpine`.
4. Se for executar os comandos dentro de uma distribuição WSL, habilite essa distribuição em **Settings > Resources > WSL Integration**. Se usar PowerShell no Windows, essa integração não é necessária.
5. No PowerShell, na pasta do projeto, confirme que o CLI consegue falar com o engine:

   ```powershell
   docker info
   docker compose version
   ```

Se `docker info` disser que não consegue conectar ao Docker API/engine, o Desktop ainda está iniciando, está parado ou está usando o modo Windows containers. Abra o Desktop, inicie/reinicie o engine e confirme que está em Linux containers.

## Executar localmente

1. Instale as dependências na raiz:

   ```sh
   npm install
   ```

2. Crie o arquivo de ambiente a partir do exemplo:

   ```powershell
   Copy-Item .env.example .env
   ```

   O `.env.example` contém todas as variáveis usadas nesta estrutura. O `.env` é local e ignorado pelo Git. As credenciais padrão são exclusivamente para desenvolvimento.

3. Inicie o PostgreSQL:

   ```sh
   npm run db:up
   ```

4. Confira se o container está saudável e se o PostgreSQL aceita conexões:

   ```sh
   docker compose ps
   docker compose exec postgres pg_isready -U valdewiki_dev -d valdewiki
   ```

   `pg_isready` deve responder `accepting connections`. Para testar uma consulta:

   ```sh
   docker compose exec postgres psql -U valdewiki_dev -d valdewiki -c "SELECT current_database(), current_user;"
   ```

5. Em outro terminal, inicie a interface e a API:

   ```sh
   npm run dev
   ```

   - Interface: `http://localhost:5173`
   - API: `http://localhost:4000`
   - Estado da API e conexão com o banco: `http://localhost:4000/api/v1/health`

   No PowerShell, verifique a API com:

   ```powershell
   Invoke-RestMethod http://localhost:4000/api/v1/health
   ```

   Com o banco em execução, a resposta esperada é `status: ok` e `database: connected`. A interface também encaminha chamadas `/api` para a API durante o desenvolvimento.

## Como o banco local funciona

O Docker Compose inicia um container PostgreSQL 17 e publica a porta interna `5432` apenas no endereço local do computador. A API Node.js roda diretamente no Windows e conecta-se a `localhost:5432` usando `DATABASE_URL`. O banco chama-se `valdewiki`, com usuário `valdewiki_dev`.

Os dados ficam em um volume nomeado do Docker (`valdewiki-postgres`), separado do container. Assim, parar ou recriar o container não apaga os dados:

- `npm run db:down`: para/remove o container, mas preserva o volume e os dados.
- `npm run db:up`: inicia novamente usando os dados existentes.
- `docker compose down --volumes`: remove também o volume e **apaga permanentemente os dados locais**; use apenas se realmente quiser reiniciar o banco do zero.

Se a porta `5432` já estiver ocupada, altere `POSTGRES_PORT` no `.env` (por exemplo, para `5433`) e atualize a porta em `DATABASE_URL` para o mesmo valor. Se alterar usuário, senha ou nome do banco depois que o volume já tiver sido criado, as credenciais armazenadas no banco não mudam automaticamente; mantenha os valores originais ou recrie o banco sabendo que remover o volume apaga os dados.

O banco está configurado localmente, mas as tabelas da aplicação e as migrações ainda serão criadas nas próximas etapas do projeto. As credenciais do exemplo não devem ser reutilizadas em produção.

## Build

```sh
npm run build
```

## Estrutura

```text
client/
  src/
    app/
    components/
    features/
    services/
server/
  src/
    config/
    db/
    routes/
PLANEJAMENTO.md
compose.yaml
```
