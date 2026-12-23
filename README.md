# 🇧🇷 Meu Brasil — Backend API

Backend desenvolvido em **Node.js e Express** para fornecer serviços de armazenamento e consulta de registros de localização associados aos municípios disponibilizados pela API do IBGE.

## 📌 Sobre o projeto

O backend do Meu Brasil é responsável por receber os dados enviados pelo aplicativo mobile, validar as informações, armazenar os registros em um arquivo JSON e disponibilizar uma rota para consulta dos dados cadastrados.

A aplicação funciona como uma API REST, permitindo a comunicação entre o frontend e a camada responsável pelo armazenamento das informações.

## 🎯 Objetivos

- Desenvolver uma API utilizando Node.js e Express.
- Receber dados enviados pelo aplicativo mobile.
- Implementar requisições HTTP POST e GET.
- Validar os dados recebidos.
- Armazenar registros em arquivo JSON.
- Disponibilizar os registros para consulta pelo frontend.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| Node.js | Ambiente de execução JavaScript |
| Express | Criação do servidor e das rotas |
| JavaScript | Linguagem de programação |
| CORS | Permissão de comunicação entre aplicações |
| Nodemon | Reinicialização automática do servidor durante o desenvolvimento |
| JSON | Formato de armazenamento dos registros |
| File System (fs) | Leitura e escrita de arquivos |

## 📂 Estrutura do projeto

```text
Meu-Brasil---Back/
│
├── src/
│   ├── routes/
│   │   └── registros.js
│   │
│   └── server.js
│
├── data/
│   └── registros.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Organização dos arquivos

- `src/server.js`: configura e inicia o servidor Express.
- `src/routes/registros.js`: contém as rotas GET e POST.
- `data/registros.json`: armazena os registros cadastrados.
- `.gitignore`: define os arquivos e pastas que não devem ser enviados ao GitHub.
- `package.json`: contém as dependências e os comandos do projeto.

## ⚙️ Instalação e execução

### 1. Pré-requisitos

- Node.js instalado.
- npm instalado.
- VS Code ou outro editor de código.

### 2. Clonar o repositório

```bash
git clone https://github.com/Camilla-uchoa/Meu-Brasil---Back.git
```

### 3. Acessar a pasta

```bash
cd Meu-Brasil---Back
```

### 4. Instalar as dependências

```bash
npm install
```

### 5. Iniciar o servidor

Modo desenvolvimento:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

O servidor será iniciado na porta 3000.

Mensagem esperada:

```text
Servidor rodando na porta 3000
```

## 📡 Endpoints disponíveis

### GET /

Verifica se a API está funcionando.

Exemplo:

`http://localhost:3000/`

Resposta:

```json
{
  "mensagem": "API Meu Brasil funcionando!"
}
```

### GET /registros

Retorna todos os registros armazenados no arquivo JSON.

Exemplo:

`http://localhost:3000/registros`

Resposta ilustrativa:

```json
[
  {
    "id": 1735000000000,
    "municipio": "Recife",
    "codigoIBGE": 2611606,
    "latitude": -8.0476,
    "longitude": -34.877,
    "data": "2026-12-23T04:30:00.000Z"
  }
]
```

### POST /registros

Recebe e armazena uma nova localização.

Exemplo de dados enviados:

```json
{
  "municipio": "Recife",
  "codigoIBGE": 2611606,
  "latitude": -8.0476,
  "longitude": -34.877
}
```

Após receber os dados, o backend:

1. Valida as informações.
2. Lê os registros existentes.
3. Cria um novo registro com identificador e data.
4. Adiciona o registro à lista.
5. Atualiza o arquivo JSON.
6. Retorna uma mensagem de sucesso.

## 💾 Persistência de dados

O projeto utiliza um arquivo chamado `registros.json` para armazenar as informações.

Essa abordagem permite persistir os registros sem a necessidade de configurar um banco de dados externo.

Os dados são armazenados em formato JSON e permanecem disponíveis após o encerramento e reinício do servidor, desde que o arquivo seja preservado.

## 🔄 Comunicação com o frontend

O aplicativo mobile realiza requisições HTTP para os endpoints disponibilizados pelo backend.

O fluxo de comunicação é:

1. O usuário seleciona um município no aplicativo.
2. O dispositivo captura a localização GPS.
3. O frontend envia os dados por meio de uma requisição POST.
4. O backend recebe e valida as informações.
5. O registro é armazenado no arquivo JSON.
6. O frontend utiliza a rota GET para consultar o histórico.

## 👩‍💻 Desenvolvimento

Projeto acadêmico desenvolvido para demonstrar conhecimentos em desenvolvimento backend, criação de APIs REST, manipulação de arquivos e integração entre aplicações.

**Desenvolvedora:** Camilla Uchôa dos Santos

**Repositório:** https://github.com/Camilla-uchoa/Meu-Brasil---Back
