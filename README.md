# 🐘 PostgreSQL Playground

Ambiente para praticar SQL com um PostgreSQL real executado diretamente no navegador por meio de WebAssembly (PGlite). Não exige servidor, instalação ou banco remoto: abra a página e comece a escrever consultas.

A interface é inspirada em clientes como o DBeaver e reúne editor SQL, navegador de objetos, abas de scripts, terminal DDL, visualizador de dados e diagrama ER.

**Demonstração:** https://projetossantiago.github.io/postgresql-playground/

## ✨ Funcionalidades

### Banco de dados

- Motor PostgreSQL real (PGlite 0.2.17) executado no navegador.
- Inicialização com banco vazio ou banco de exemplo, com as tabelas `departamentos`, `funcionarios`, `projetos` e `alocacoes`.
- Um banco ativo por vez: carregar outro arquivo substitui o banco atual.
- Importação de arquivos com detecção automática de formato ou seleção manual.
- Barra de progresso e opção de cancelamento durante a importação.

| Formato | Extensões |
|---|---|
| Dump SQL | `.sql`, `.sql.gz`, `.txt` |
| Dump custom do `pg_dump -Fc` | `.dump`, `.backup` |
| Backup TAR | `.tar`, `.tar.gz`, `.tgz` |
| Backup PGlite | `.pglite` |
| Banco SQLite | `.sqlite`, `.sqlite3`, `.db` |

- Exportação do banco atual como arquivo `.tar` do PGlite.

### Editor SQL

- Destaque de sintaxe para palavras-chave, funções, tipos, tabelas, colunas, textos, números e comentários.
- Autocompletar com `Ctrl + Espaço`, considerando tabelas e colunas do banco carregado.
- Formatação de SQL com `Ctrl + Shift + F`; quando há texto selecionado, formata somente a seleção.
- Snippets rápidos por contexto (chips), com navegação entre campos pela tecla `Tab` e retorno com `Shift + Tab`.
- Busca e substituição na aba atual ou em todas as abas (`Alt + F`).
- Numeração de linhas e indicação visual do ponto de erro.
- Execução da consulta com `Ctrl + Enter`; quando há um trecho selecionado, executa a seleção.
- Execução das consultas de todas as abas pelo menu **SQL Editor**.
- Várias janelas/abas de consulta, com opção de criar, renomear, fixar, fechar e reabrir a última fechada.
- Abas organizadas por etapas de trabalho.
- Salvamento manual dos scripts no navegador (`Ctrl + S`).
- Histórico e favoritos de comandos.
- Barra de status com informações do banco e da conexão.
- Desfazer (`Ctrl + Z`) e refazer (`Ctrl + Shift + Z`) edições de texto, com histórico independente por janela SQL/DDL.

### Projetos e compartilhamento de scripts

- Salvar projetos no armazenamento local do navegador.
- Exportar as abas de um projeto em um arquivo `.zip`.
- Gerar e importar códigos `CW1` para compartilhar as abas atuais.
- Abrir projetos salvos, exportar seus scripts ou excluir projetos.

### Criação e alteração de estrutura (DDL)

- Janelas específicas para comandos de criação e alteração de estruturas, como `CREATE`, `ALTER`, índices e views.
- Execução de comandos DDL com savepoints.
- Botão **Desfazer último comando** para reverter a última operação DDL registrada.
- Confirmação antes de executar operações destrutivas, como `DROP` e `TRUNCATE`.
- Meta-comandos disponíveis: `\dt`, `\d tabela`, `\dn` e `\clear`.
- Geração do DDL do esquema atual e do comando `CREATE TABLE` de uma tabela específica.

### Resultados e visualização de dados

- Resultados apresentados em tabelas com paginação.
- Tamanho de página configurável entre 50 e 1000 linhas.
- Rolagem horizontal e vertical nas tabelas de resultados; células com conteúdo longo podem ser lidas sem serem reduzidas a reticências.
- Copiar resultados e exportar em CSV ou JSON.
- Geração de gráfico SVG a partir dos resultados, com opção de exportação.
- Aba **Dados** para consultar o conteúdo das tabelas, com ordenação e filtros.
- Aba **Estrutura** para visualizar tabelas, colunas e chaves.

### Diagrama ER

- Diagrama com notação crow's foot (pé de galinha).
- Exibição de cardinalidade e nome da constraint ao passar o mouse sobre os relacionamentos.
- Arrastar tabelas, aplicar zoom, reorganizar e ajustar o diagrama à tela.
- Filtro por schema e opção para mostrar somente tabelas com relacionamento.
- Exportação do diagrama em SVG e PNG.

### Navegador do banco

- Árvore hierárquica: schema → tipo de objeto → tabela/view → colunas.
- Filtro de schemas, tabelas e colunas.
- Seleção múltipla de objetos.
- Menu de contexto por clique com o botão direito ou toque longo.
- Ações de contexto para abrir dados, gerar `SELECT`, `INSERT` e `CREATE TABLE`, executar `DROP`, visualizar no diagrama, renomear e copiar nomes.
- Painel lateral redimensionável e opção de recolher/expandir colunas.

### Interface

- Tema claro e escuro, com persistência da preferência.
- Layout responsivo para telas menores.
- Painel lateral redimensionável.
- Modo de visualização lado a lado para editor e resultados.
- Menus superiores para operações de arquivo, edição e SQL Editor.

## ⌨️ Atalhos de teclado

No Mac, use `⌘` no lugar de `Ctrl` quando aplicável.

| Atalho | Ação |
|---|---|
| `Ctrl + Enter` | Executar a consulta ou somente o trecho selecionado |
| `Ctrl + Shift + F` | Formatar SQL |
| `Alt + F` | Abrir busca e substituição |
| `Ctrl + Espaço` | Abrir sugestões de autocompletar |
| `Ctrl + Z` | Desfazer a última edição de texto na janela atual |
| `Ctrl + Shift + Z` | Refazer a edição desfeita na janela atual |
| `Tab` | Inserir recuo de 4 espaços; após inserir um chip, avançar para o próximo campo |
| `Shift + Tab` | Voltar ao campo anterior de um snippet |
| `Ctrl + S` | Salvar os scripts de todas as janelas |
| `Alt + N` | Criar uma nova janela de consulta |
| `Alt + Shift + N` | Criar uma nova janela DDL |
| `Alt + W` | Fechar a janela atual |
| `Alt + Shift + T` | Reabrir a última janela fechada |
| `F2` | Renomear a janela/aba |
| `Ctrl + B` | Mostrar ou ocultar o navegador do banco |
| `Alt + Shift + L` | Alternar entre tema claro e escuro |
| `Esc` | Fechar menus e janelinhas |

Os atalhos também podem ser consultados na interface em **Editar → Atalhos de teclado**.

## 🗂️ Estrutura do projeto

O código é organizado em camadas. Os arquivos de `js/` são scripts comuns, sem `import`/`export`, e compartilham o escopo global. A ordem de carregamento no `index.html` é importante, pois alguns arquivos dependem de funções e variáveis definidos anteriormente.

```text
.
├── index.html                 Marcação da página e ordem de carregamento
├── README.md                  Documentação do projeto
├── css/
│   └── style.css              Temas, editor, ER, resultados e layout responsivo
└── js/
    ├── theme-init.js          Aplica o tema salvo antes da renderização
    ├── core.js                Atalhos $, referências aos elementos e estado global
    ├── syntax-highlight.js    Destaque de sintaxe SQL e execução por atalho
    ├── autocomplete.js        Autocompletar SQL
    ├── engine.js              Inicialização do motor PostgreSQL (PGlite)
    ├── import-stream.js       Importação em fluxo e leitura de SQL/SQL.GZ
    ├── import-pgdump.js       Leitura de dumps custom do pg_dump (-Fc)
    ├── import-formats.js      Importação SQL, SQLite, PGlite e TAR
    ├── export-db.js           Exportação do banco em TAR do PGlite
    ├── metadata.js            Metadados de tabelas, colunas e chaves
    ├── execution.js           Execução de consultas
    ├── er-diagram.js          Diagrama entidade-relacionamento
    ├── sql-formatter.js       Formatação de SQL
    ├── query-tabs.js          Abas de consulta, histórico de edição e atalhos
    ├── results.js             Resultados, paginação, exportação, gráficos e dados
    ├── sidebar.js             Navegador do banco e controle de tema
    ├── ddl-terminal.js        Terminal e operações DDL
    ├── workspace.js           Histórico, favoritos, menus, layout e atalhos
    └── extras.js              Barra de status, snippets, busca, projetos, ZIP e CW1
```

> ⚠️ Ao adicionar ou reorganizar arquivos JavaScript, atualize também as tags `<script>` no `index.html`, preservando a ordem das dependências.

## 🧩 Dependências externas

As bibliotecas são carregadas por CDN. Portanto, é necessária conexão com a internet para carregar a aplicação e suas dependências.

| Biblioteca | Uso | Origem |
|---|---|---|
| PGlite 0.2.17 | Motor PostgreSQL em WebAssembly | jsDelivr |
| sql.js 1.10.3 | Leitura e conversão de arquivos SQLite durante a importação | cdnjs |

## ⚠️ Limitações e observações

- O banco ativo fica na memória do navegador. Recarregar ou fechar a página apaga o banco em uso. Use **Arquivo → Exportar .tar** para guardar uma cópia.
- O salvamento dos scripts é manual, por meio de `Ctrl + S` ou do botão **Salvar scripts**.
- Projetos e preferências são armazenados localmente no navegador; não há sincronização automática entre dispositivos.
- Bancos muito grandes dependem da memória disponível no dispositivo e do desempenho do navegador.
- É um ambiente de estudo e testes, não um substituto para um servidor PostgreSQL em produção.
- Recursos que dependem de um servidor PostgreSQL externo, como gerenciamento de instâncias, usuários/roles e criação de bancos no servidor, não fazem parte do ambiente local.
