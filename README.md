# Resort Dom Basílio

Projeto acadêmico de um site institucional para um resort fictício, desenvolvido com foco em organização visual, navegação, responsividade e experiência do usuário.

O **Resort Dom Basílio** apresenta informações sobre hospedagem, lazer, gastronomia, galeria, reservas e contato, simulando a presença digital de um resort real.

## 🌐 Site publicado

Acesse o projeto online:

https://bhsantana.github.io/resort-dom-basilio/

## 📌 Sobre o projeto

O projeto foi desenvolvido inicialmente com tecnologias front-end, com o objetivo de praticar conceitos de desenvolvimento web e construção de interfaces.

Atualmente, o sistema conta com páginas dedicadas para:

- Início
- O Resort
- Acomodações
- Lazer
- Gastronomia
- Galeria
- Reservas
- Contato

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Git
- GitHub
- GitHub Pages

## 🚀 Melhorias da versão otimizada

Nesta atualização, o projeto passou por uma revisão de desempenho, organização e manutenção.

Principais melhorias:

- Conversão das imagens de PNG para WebP.
- Redução do projeto de aproximadamente 28 MB para 2,1 MB.
- Reorganização do CSS por seções.
- Remoção de regras CSS repetidas ou sem utilização.
- Separação do JavaScript em funções específicas.
- Centralização do número utilizado nos links do WhatsApp.
- Correção da estrutura semântica da página inicial.
- Correção da estrutura HTML da galeria.
- Melhorias no menu responsivo, formulários e visualizador de imagens.
- Preservação do conteúdo e da identidade visual do site.

## 📁 Estrutura do projeto

```text
resort-dom-basilio/
│
├── css/
├── imagens/
├── js/
│
├── index.html
├── sobre.html
├── acomodacoes.html
├── lazer.html
├── gastronomia.html
├── galeria.html
├── reservas.html
└── contato.html
```

As imagens do projeto utilizam o formato WebP para reduzir o tempo de
carregamento sem comprometer a qualidade visual.

## Executar localmente

### Requisitos

- Node.js e npm
- XAMPP com MariaDB

### Configuração

1. Inicie o MariaDB no XAMPP.
2. Execute o arquivo `database/schema.sql` no phpMyAdmin ou no HeidiSQL para criar o banco e a tabela.
3. Crie o arquivo `.env` a partir do modelo `.env.example` e ajuste usuário e senha do MariaDB, se necessário.
4. No terminal, dentro da pasta do projeto, instale as dependências:

   ```bash
   npm install