# Aula 04 — Interatividade no React Native

## 1. O que é interatividade?

A interatividade permite que o usuário execute ações e interaja com os elementos de um aplicativo.

Por exemplo:
- Clicar em um botão.
- Abrir uma tela.
- Enviar um formulário.
- Selecionar uma opção.
- Executar uma função.
- Alterar informações na interface.

No React Native, podemos utilizar componentes e eventos para criar essas interações.

## 2. Button

O `Button` é um componente nativo utilizado para criar botões simples.

Ele permite executar uma função quando o usuário pressiona o botão.

A principal propriedade é `onPress`, responsável por definir o que acontece quando o botão é pressionado.

### Exemplo:

    import { View, Button, Alert } from 'react-native';

    export default function App() {
      function mostrarMensagem() {
        Alert.alert('Olá!', 'Você clicou no botão.');
      }

      return (
        <View>
          <Button
            title="Clique aqui"
            onPress={mostrarMensagem}
          />
        </View>
      );
    }

Nesse exemplo:

- `title`: define o texto do botão.
- `onPress`: define a função executada ao pressionar.
- `Alert.alert`: exibe uma mensagem na tela.

## 3. Pressable

O `Pressable` é um componente utilizado para detectar interações de toque.

Diferentemente do `Button`, ele permite criar botões personalizados, com maior controle sobre a aparência e o comportamento.

É muito utilizado para criar:
- Botões personalizados.
- Cards clicáveis.
- Menus.
- Elementos interativos.
- Áreas de toque.

### Exemplo:

    import { View, Text, Pressable } from 'react-native';

    export default function App() {
      function handlePress() {
        console.log('Botão pressionado!');
      }

      return (
        <View>
          <Pressable onPress={handlePress}>
            <Text>Clique aqui</Text>
          </Pressable>
        </View>
      );
    }

Nesse exemplo, quando o usuário pressiona o texto, a função `handlePress` é executada.

## 4. TouchableOpacity

O `TouchableOpacity` é um componente utilizado para criar áreas clicáveis.

Quando o usuário pressiona o componente, sua opacidade diminui temporariamente, produzindo um efeito visual de toque.

É bastante utilizado para criar botões personalizados.

### Exemplo:

    import { View, Text, TouchableOpacity } from 'react-native';

    export default function App() {
      return (
        <View>
          <TouchableOpacity
            onPress={() => console.log('Clicado!')}
          >
            <Text>Entrar</Text>
          </TouchableOpacity>
        </View>
      );
    }

Nesse exemplo, o usuário pode pressionar o componente e executar uma função.

**Observação:** `TouchableOpacity` continua disponível, mas o `Pressable` costuma ser a escolha mais flexível para novos componentes interativos.

## 5. Eventos

Os eventos são ações que acontecem durante a interação do usuário com o aplicativo.

No React Native, podemos utilizar diferentes propriedades para detectar essas ações.

| Evento | Função |
|---|---|
| onPress | Detecta um pressionamento. |
| onLongPress | Detecta um pressionamento prolongado. |
| onPressIn | Executado quando o toque começa. |
| onPressOut | Executado quando o toque termina. |

### Exemplo:

    import { View, Text, Pressable } from 'react-native';

    export default function App() {
      return (
        <View>
          <Pressable
            onPress={() => console.log('Pressionado')}
            onLongPress={() => console.log('Segurou o botão')}
          >
            <Text>Interaja comigo</Text>
          </Pressable>
        </View>
      );
    }

Nesse exemplo, existem duas possibilidades:

- Ao pressionar normalmente, aparece uma mensagem no console.
- Ao manter o botão pressionado, outra mensagem é exibida.

## 6. Arrow Functions nos eventos

É comum encontrar funções escritas diretamente dentro das propriedades dos componentes.

Exemplo:

    <Pressable onPress={() => console.log('Olá!')}>
      <Text>Clique aqui</Text>
    </Pressable>

A expressão `() =>` representa uma Arrow Function.

Ela permite criar uma função de maneira mais curta, sem precisar declarar uma função separadamente.

Também podemos utilizar uma função já declarada:

    function mostrarMensagem() {
      console.log('Olá!');
    }

    <Pressable onPress={mostrarMensagem}>
      <Text>Clique aqui</Text>
    </Pressable>

As duas abordagens são válidas.

---

## 7. Resumo da aula

| Componente ou propriedade | Finalidade |
|---|---|
| Button | Criar botões simples. |
| Pressable | Criar elementos interativos personalizados. |
| TouchableOpacity | Criar áreas clicáveis com efeito de opacidade. |
| onPress | Detectar pressionamentos. |
| onLongPress | Detectar pressionamentos prolongados. |
| onPressIn | Detectar o início do toque. |
| onPressOut | Detectar o fim do toque. |
| Arrow Function | Escrever funções de maneira mais concisa. |

A interatividade permite transformar uma interface estática em um aplicativo no qual o usuário pode executar ações e receber respostas.
