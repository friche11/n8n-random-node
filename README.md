<h1 align="center" style="font-weight: bold;">Custom Node Random 🎲</h1>

</br>
<b>
Este projeto é um conector personalizado para a plataforma de automação <a href="https://n8n.io">n8n</a>.  
O node criado se chama <code>Random</code> e permite gerar números randômicos utilizando a API do <a href="https://www.random.org/clients/http/">Random.org</a>.
</b>

---

<h2 id="started">🚀 Rodando localmente</h2>

<h3>Pré-requisitos</h3>

Tenha instalado as tecnologias abaixo:

- [Node.js 22 LTS](https://nodejs.org/en/download/package-manager)
- [TypeScript](https://www.typescriptlang.org/download)
- [Docker Desktop](https://docs.docker.com/get-docker/)
- [Git](https://git-scm.com/downloads)
- [Visual Studio Code](https://code.visualstudio.com/download)

---

<h3>📥 Clonando</h3>

Abra o git bash em alguma pasta e insira o comando abaixo para clonar o repositório

```bash
git clone https://github.com/friche11/n8n-random-node.git
```

Abra a pasta do projeto clonado, botão direito do mouse e clique em "Open git bash here". O terminal do git bash abrirá e você executará o comando abaixo para abrir o projeto no vscode

```bash
code .
```

Com o projeto aberto você deve criar um .env na raiz e colocar as variáveis de ambiente descritas abaixo. Pode colocar o usuário e senha que quiser.

- `POSTGRES_USER=<seu usuário>`
- `POSTGRES_PASSWORD=<sua senha>`
- `POSTGRES_DB=n8n`
- `POSTGRES_NON_ROOT_USER=<seu usuário>`
- `POSTGRES_NON_ROOT_PASSWORD=<sua senha>`

<h3>⚙️ Instalando dependências</h3>

Na raiz do projeto, rode:

```bash
npm install
```

Uma pasta `node_modules` será criada, essas são as dependências do projeto.

<h3>🏗️ Build do projeto</h3>

Ao executar o comando abaixo você vai compilar o node TypeScript para a pasta <code>dist/</code>

```bash
npm run build
```

<h3>🐳 Subindo com Docker Compose</h3>

O projeto já vem com <code>docker-compose.yml</code> e <code>docker-compose.override.yml</code> configurados para rodar o n8n e um banco PostgreSQL.
Para subir a stack, inicie o Docker Desktop e espere a engine dele inicializar, depois rode no terminal na raiz do projeto:

```bash
docker compose up -d
```

O n8n estará disponível em:
[http://localhost:5678](http://localhost:5678)

<h3>📂 Estrutura do Custom Node</h3>

Após o build, o node é montado no container dentro de:

`/home/node/.n8n/custom/n8n-nodes-random/`

A estrutura final dentro do container:

```bash
n8n-nodes-random/
├─ dist/
│  └─ nodes/Random/random.svg
│  └─ Random.node.d.ts
│  └─ Random.node.js
│  └─ Random.node.map
│  └─ tsconfig.tsbuildinfo
├─ package.json
├─ Random.node.json
```

<h3>🎲 Como usar o Node Random</h3>

- No editor do n8n no localhost crie sua conta.
- Ao entrar na tela inicial do n8n crie um workflow com o nome que quiser.
- Você deve clicar no símbolo de `+` e pesquisar `Random`. Selecione o node `Random`, que é o node customizado do projeto.
- Configure os campos:
    - Min → valor mínimo (inteiro).
    - Max → valor máximo (inteiro).
- Execute o node clicando em `Test Step` → ele fará uma chamada à API do Random.org e retornará um número randômico dentro do intervalo informado.

A imagem abaixo mostra o node Random em funcionamento

<img width="1919" height="956" alt="image" src="https://github.com/user-attachments/assets/0d1e7bdb-b4e1-4b97-bc9a-d8feeadba7db" />

<h3>🧪 Testes</h3>
Para testar, rode cenários diferentes no editor do n8n:

- Min=1, Max=10 → retorna número entre 1 e 10.
- Min=10, Max=10 → erro: `Min must be less than Max.`
- Min=1.5, Max=5 → erro: `Both Min and Max must be integers.`
- Ao perder a conexão de rede → erro: `Failed to fetch random number from random.org.`

Observação: ao tentar colocar nos campos Min e Max somente vírgulas ou pontos finais o erro deverá ser `Both Min and Max must be integers.`

<h3 id="contribute">🤝 Contribuindo</h3>

Este projeto está sob a licença MIT. Consulte o arquivo `LICENSE.md` para mais detalhes.

Contribuições são bem-vindas! Para sugerir melhorias, envie um pull request explicando o problema/melhoria identificado e o que foi feito para resolver.

[📝 Como fazer um Pull Request](https://www.atlassian.com/br/git/tutorials/making-a-pull-request)

[💾 Padrões de Commit](https://github.com/iuricode/padroes-de-commits)