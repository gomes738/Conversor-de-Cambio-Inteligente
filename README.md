# 💰 Conversor de Câmbio Inteligente

Um conversor de moedas moderno e eficiente que utiliza a **AwesomeAPI** para fornecer cotações em tempo real de Dólar (USD), Euro (EUR) e Bitcoin (BTC) em relação ao Real (BRL).

## 🚀 Tecnologias Utilizadas

- **HTML5 & CSS3**: Estrutura e estilização moderna com design responsivo.
- **TypeScript**: Manipulação de dados de forma segura e tipada.
- **AwesomeAPI**: Fonte de dados para cotações atualizadas.

## ✨ Funcionalidades

- **Conversão em Tempo Real**: Os valores são calculados instantaneamente enquanto você digita (evento de input).
- **Cotações Automáticas**: O sistema busca os valores mais recentes assim que a página é carregada.
- **Formatação Inteligente**: Exibição automática dos símbolos monetários correspondentes ($ para USD, € para EUR, ₿ para BTC e R$ para BRL).
- **Tratamento de Erros**: Mensagem visual caso a API esteja fora do ar ou ocorra erro de conexão.
- **Atualização Periódica**: As taxas são atualizadas automaticamente a cada 30 segundos.

## 🛠️ Como Executar o Projeto

Como este projeto utiliza **TypeScript**, você precisa compilar o código antes de abrir no navegador.

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado.

### Passos
1. Clone o repositório ou baixe os arquivos.
2. No terminal, dentro da pasta do projeto, instale as dependências:
   ```bash
   npm install
   ```
3. Para compilar o código TypeScript:
   ```bash
   npx tsc
   ```
   *Isso criará a pasta `dist` com o arquivo JavaScript pronto para o navegador.*
4. Abra o arquivo `index.html` utilizando a extensão **Live Server** do VS Code (ou qualquer servidor local de sua preferência).

### Modo de Desenvolvimento (Auto-compilação)
Se você quiser editar o código e ver as mudanças na hora, use:
```bash
npm run watch
```
Este comando deixará o TypeScript "vigiando" suas alterações e atualizando a pasta `dist` automaticamente.

## 📝 Requisitos do Desafio Cumpridos

- [x] **Tratamento de Erros**: Exibe mensagem se a API falhar.
- [x] **Real-time**: Conversão automática via eventos de input.
- [x] **Formatação de Moeda**: Uso de métodos para exibir símbolos e valores corretos.

---

