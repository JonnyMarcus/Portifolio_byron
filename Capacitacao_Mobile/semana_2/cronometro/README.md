<div align="center">

# ⏱️ Cronômetro

**Inicie, pause e zere o tempo com um toque.**

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

<img src="docs/celular-inicio.jpeg" alt="Cronômetro parado em 00:00.00" width="220">
&nbsp;&nbsp;
<img src="docs/celular-rodando.jpeg" alt="Cronômetro rodando" width="220">
&nbsp;&nbsp;
<img src="docs/celular-pausado.jpeg" alt="Cronômetro pausado" width="220">

</div>

## ✨ Funcionalidades

- Contagem no formato `mm:ss.cc` (minutos, segundos e centésimos)
- Atualização a cada 10 ms
- **Iniciar / Parar**: o tempo continua de onde parou
- **Limpar**: para o cronômetro e zera tudo
- Ícones nos botões com `lucide-react-native`

## ⚙️ Como funciona

```mermaid
flowchart LR
    A[Toque em Iniciar] --> B[setInterval<br>a cada 10 ms]
    B --> C[Soma 10 ms<br>no tempo]
    C --> D[formataTimer<br>mm:ss.cc]
    D --> E[Tela atualizada]
    A -->|toque em Parar| F[clearInterval<br>desliga o relógio]
```

## 🚀 Como rodar

Você precisa do **Node.js 22 LTS** e do app **Expo Go** no celular.

1. Clone o repositório e entre na pasta do projeto.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o projeto e leia o QR code com o Expo Go (celular e computador na mesma rede Wi-Fi):

   ```bash
   npx expo start -c
   ```

   Se a rede bloquear a conexão, use `npx expo start -c --tunnel`.

Também dá para abrir no navegador apertando `w` no terminal.

## 📚 Bibliotecas

| Biblioteca | Para que serve |
|---|---|
| [Expo Router](https://docs.expo.dev/router/introduction/) | Navegação e estrutura de telas |
| [NativeWind](https://www.nativewind.dev) + Tailwind CSS v3 | Estilos com `className` |
| [lucide-react-native](https://lucide.dev) | Ícones dos botões |

## 📁 Estrutura

```
cronometro/
├── assets/images/cronometro.png   # ícone da tela
├── docs/screenshots/              # imagens deste README
├── src/app/
│   ├── _layout.tsx                # layout raiz (importa o CSS)
│   └── index.tsx                  # tela do cronômetro
├── babel.config.js                # className com NativeWind
├── metro.config.js                # empacotador ligado ao NativeWind
├── tailwind.config.js             # configuração do Tailwind
└── global.css                     # estilos base do Tailwind
```

## 📚 O que aprendi

- Guardar e atualizar o tempo com `useState`
- Criar e desligar um `setInterval` com `useEffect` e função de limpeza
- Guardar o identificador do relógio com `useRef`
- Formatar números com `Math.floor`, `%` e `padStart`
- Configurar NativeWind e Tailwind num projeto Expo com TypeScript
- Resolver problemas de versão (Node, Reanimated e sintaxe do CSS)

## 🐛 Problemas comuns

- **Metro travado em 99%**: use Node 22 LTS e rode `npx expo start -c`.
- **Erro `Unable to resolve react-native/...` no Reanimated**: rode `npx expo install react-native-reanimated react-native-worklets`.
- **Estilos não aparecem**: confira se o `_layout.tsx` importa o `global.css` e se ele usa a sintaxe do Tailwind 3 (`@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`).

## 👤 Autor

Feito por [Jonny](https://github.com/JonnyMarcus).
