# Projeto API SDM_25_2 (versão simplificada) 🚀

Olá! Sou estagiário júnior e fiz essa API para a disciplina na faculdade.
Ela é simples e tem as tabelas do trabalho: cidades, categorias, clientes, produtos, pedidos e pedidos_produtos.

## Como usar (passo a passo)
1. Abra o MySQL e rode o arquivo `sql/schema.sql` para criar o banco e inserir dados de exemplo.
2. Abra a pasta do projeto no terminal.
3. Rode `npm install` para instalar dependências.
4. Rode `npm start` para iniciar (servidor em http://localhost:3000).
5. Teste com Postman / Insomnia:
   - GET /clientes
   - POST /clientes { "nome":"Ana", "altura":1.7, "nascimento":"2000-01-01", "cidade_id":1 }
   - PUT /produtos/1 { "nome":"Novo", "preco":100, "quantidade":5, "categoria_id":1 }
   - DELETE /pedidos/1

## Observações
- Conexão MySQL já configurada para user `admin` e senha `1234`.
- Mantive o código bem simples pra apresentar na faculdade.
- Se quiser, eu deixo esse projeto no meu GitHub também.
