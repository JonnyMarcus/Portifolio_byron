# Aula 01 — Introdução ao React Native

## 1. O que é React Native?

O React Native é um framework de desenvolvimento mobile criado pela Meta que permite desenvolver aplicativos para Android e iOS utilizando JavaScript ou TypeScript.

Com ele, podemos criar aplicativos para celulares sem precisar desenvolver um projeto completamente separado para cada sistema operacional.

Exemplos de aplicações:
- Aplicativos de delivery.
- Aplicativos de bancos.
- Redes sociais.
- Aplicativos de agendamento.
- Aplicativos de lojas virtuais.

## 2. Como funciona?

O React Native utiliza conceitos do React, principalmente:

- Componentes.
- Props (propriedades).
- State (estado).
- Hooks.

Entretanto, existe uma diferença importante:

- **React:** geralmente utilizado para desenvolver interfaces web.
- **React Native:** utilizado para desenvolver aplicativos mobile com componentes nativos.

No React tradicional, utilizamos HTML para estruturar a interface.

No React Native, utilizamos componentes próprios.

### Exemplo com React (Web)

    function App() {
      return (
        <div>
          <h1>Olá, mundo!</h1>
          <button>Clique aqui</button>
        </div>
      );
    }

### Exemplo com React Native

    import { View, Text, Button } from 'react-native';

    export default function App() {
      return (
        <View>
          <Text>Olá, mundo!</Text>
          <Button title="Clique aqui" />
        </View>
      );
    }

### Principais diferenças

| React (Web) | React Native |
|---|---|
| div | View |
| h1 | Text |
| button | Button |
| CSS | StyleSheet |

**Importante:** React Native não utiliza HTML nem renderiza uma página web. Ele utiliza componentes que representam elementos da interface nativa do dispositivo.

## 3. O que é Expo?

O Expo é um conjunto de ferramentas que facilita o desenvolvimento com React Native.

Ele simplifica tarefas como:

- Configuração do ambiente.
- Execução do aplicativo.
- Testes no celular.
- Acesso a recursos do dispositivo.

Com o Expo, podemos desenvolver e testar aplicativos utilizando nosso próprio celular, sem precisar configurar inicialmente um emulador Android.
