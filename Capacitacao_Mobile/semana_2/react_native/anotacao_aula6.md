# Aula 06 — Renderização Condicional e Listas no React Native

## 1. O que é Renderização Condicional?

A renderização condicional permite mostrar ou esconder elementos na tela dependendo de uma condição.

Por exemplo:
- Mostrar uma mensagem quando o usuário estiver logado.
- Exibir um aviso quando uma lista estiver vazia.
- Mostrar um botão dependendo de uma determinada situação.

No React Native, podemos utilizar estruturas JavaScript como `if`, operador ternário e `&&`.

## 2. Utilizando o operador ternário

O operador ternário permite escolher entre dois elementos com base em uma condição.

Sua estrutura é:

    condição ? elementoSeVerdadeiro : elementoSeFalso

Exemplo:

    import { useState } from 'react';
    import { View, Text, Button } from 'react-native';

    export default function App() {
      const [logado, setLogado] = useState(false);

      return (
        <View>
          {logado ? (
            <Text>Bem-vindo!</Text>
          ) : (
            <Text>Faça login para continuar.</Text>
          )}

          <Button
            title="Alterar estado"
            onPress={() => setLogado(!logado)}
          />
        </View>
      );
    }

Nesse exemplo:
- Se `logado` for `true`, aparece "Bem-vindo!".
- Se `logado` for `false`, aparece "Faça login para continuar".
- Ao clicar no botão, o estado é invertido.

## 3. Utilizando o operador &&

O operador `&&` permite renderizar um elemento somente quando uma condição for verdadeira.

Exemplo:

    import { useState } from 'react';
    import { View, Text, Button } from 'react-native';

    export default function App() {
      const [mostrar, setMostrar] = useState(false);

      return (
        <View>
          <Button
            title="Mostrar mensagem"
            onPress={() => setMostrar(!mostrar)}
          />

          {mostrar && <Text>Mensagem exibida!</Text>}
        </View>
      );
    }

Nesse exemplo:
- Se `mostrar` for `true`, o texto aparece.
- Se `mostrar` for `false`, o texto não é renderizado.

**Atenção:** evite utilizar diretamente números com `&&`, pois valores como `0` podem acabar sendo exibidos na tela.

## 4. O que é renderização de listas?

Em aplicações, é muito comum precisar mostrar vários elementos semelhantes.

Por exemplo:
- Lista de usuários.
- Lista de produtos.
- Lista de barbearias.
- Lista de serviços disponíveis.

Em vez de criar um componente manualmente para cada elemento, podemos utilizar o método `map()` do JavaScript.

## 5. Utilizando o método map()

O `map()` percorre um array e retorna um novo elemento para cada item.

Exemplo:

    import { View, Text } from 'react-native';

    export default function App() {
      const nomes = ['Jonny', 'Carlos', 'Maria'];

      return (
        <View>
          {nomes.map((nome) => (
            <Text key={nome}>{nome}</Text>
          ))}
        </View>
      );
    }

Nesse exemplo:
- O `map()` percorre o array `nomes`.
- Para cada nome, um componente `Text` é criado.
- A propriedade `key` identifica cada elemento da lista.

## 6. O que é a propriedade key?

A propriedade `key` ajuda o React a identificar cada elemento de uma lista.

Ela é importante porque permite que o React identifique quais elementos foram adicionados, removidos ou modificados.

Exemplo:

    const usuarios = [
      { id: 1, nome: 'Jonny' },
      { id: 2, nome: 'Carlos' },
      { id: 3, nome: 'Maria' }
    ];

    {usuarios.map((usuario) => (
      <Text key={usuario.id}>
        {usuario.nome}
      </Text>
    ))}

**Boas práticas:**
- Utilize identificadores únicos, como `id`.
- Evite utilizar o índice do array como `key` quando os elementos podem mudar de posição.
- Não utilize valores aleatórios como `key`.

## 7. Conhecendo o FlatList

O `FlatList` é um componente do React Native utilizado para renderizar listas.

Ele é especialmente útil quando trabalhamos com muitos elementos, pois renderiza os itens conforme necessário, em vez de criar todos de uma vez.

Exemplo:

    import { View, Text, FlatList } from 'react-native';

    export default function App() {
      const usuarios = [
        { id: '1', nome: 'Jonny' },
        { id: '2', nome: 'Carlos' },
        { id: '3', nome: 'Maria' }
      ];

      return (
        <View>
          <FlatList
            data={usuarios}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Text>{item.nome}</Text>
            )}
          />
        </View>
      );
    }

Entendendo as propriedades:

- `data`: recebe o array com os dados.
- `keyExtractor`: define uma chave única para cada elemento.
- `renderItem`: define como cada elemento será exibido.
- `item`: representa o objeto atual da lista.

## 8. Diferença entre map() e FlatList

Os dois permitem renderizar listas, mas possuem diferenças importantes.

| Característica | map() | FlatList |
|---|---|---|
| Renderização | Cria todos os elementos | Renderiza conforme necessário |
| Listas pequenas | Muito útil | Também funciona |
| Listas grandes | Pode consumir mais memória | Mais eficiente |
| Scroll | Não oferece automaticamente | Oferece suporte |
| Identificação | Utiliza `key` | Utiliza `keyExtractor` |

**Regra prática:** utilize `map()` para listas pequenas e simples. Para listas maiores ou com rolagem, prefira `FlatList`.

## 9. Resumo da aula

| Conceito | Para que serve |
|---|---|
| Renderização condicional | Mostrar elementos dependendo de uma condição |
| Operador `? :` | Escolher entre dois elementos |
| Operador `&&` | Renderizar um elemento quando a condição for verdadeira |
| `map()` | Percorrer arrays e criar elementos |
| `key` | Identificar elementos de uma lista |
| `FlatList` | Renderizar listas de maneira eficiente |

**O que você aprendeu:**

- Como controlar o que aparece na tela.
- Como utilizar condições dentro do JSX.
- Como percorrer arrays com `map()`.
- Por que a propriedade `key` é importante.
- Como utilizar o `FlatList` para criar listas no React Native.
