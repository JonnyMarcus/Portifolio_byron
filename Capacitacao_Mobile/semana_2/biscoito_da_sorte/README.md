<div align="center">

# 🥠 Biscoito da Sorte

**Toque, abra o biscoito e receba um conselho em português.**

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

<img src="docs/biscoitoFechado.png" alt="Tela inicial com o biscoito fechado" width="260">
&nbsp;&nbsp;&nbsp;
<img src="docs/biscoitoAberto.png" alt="Biscoito aberto mostrando um conselho" width="260">

</div>

## ✨ Funcionalidades

- Busca um conselho aleatório em uma API
- Traduz o conselho do inglês para o português
- Abre o biscoito quando a frase chega
- Bloqueia o botão enquanto o biscoito está em uso
- Fecha o biscoito 5 segundos depois da resposta

## ⚙️ Como funciona

```mermaid
flowchart LR
    A[Toque no botão] --> B[Advice Slip<br>conselho em inglês]
    B --> C[MyMemory<br>tradução]
    C --> D[Biscoito abre<br>com a frase]
    D -->|5 segundos| E[Biscoito fecha]
```

## 🚀 Como rodar

Você precisa do **Node.js** e do app **Expo Go** no celular.

1. Clone o repositório e entre na pasta do projeto.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um arquivo `.env` na raiz do projeto:

   ```bash
   EXPO_PUBLIC_API_URL=https://api.adviceslip.com/advice
   ```

4. Inicie o projeto e leia o QR code com o Expo Go:

   ```bash
   npx expo start
   ```

## 🔌 APIs usadas

| API | Para que serve |
|---|---|
| [Advice Slip](https://api.adviceslip.com/) | Conselhos aleatórios em inglês |
| [MyMemory](https://mymemory.translated.net/doc/spec.php) | Tradução automática, com limite diário no uso gratuito |

## 📚 O que aprendi

- Atualizar a tela com `useState`
- Consumir APIs com `fetch` e `async/await`
- Encadear duas requisições
- Tratar erros com `try`, `catch` e `finally`
- Usar variáveis de ambiente no Expo

## 👤 Autor

Feito por [Jonny](https://github.com/JonnyMarcus).
