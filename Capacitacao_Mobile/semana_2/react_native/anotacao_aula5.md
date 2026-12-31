# Aula 05 — Gerenciamento de Estado no React Native

## 1. O que é State (Estado)?

State é uma informação que um componente armazena e que pode mudar durante a execução do aplicativo.

Por exemplo:
- Número de curtidas.
- Nome digitado em um formulário.
- Quantidade de produtos no carrinho.
- Se um menu está aberto ou fechado.
- Se o usuário está autenticado.

No React Native, utilizamos estados para controlar informações e atualizar a interface conforme as interações do usuário.

Quando um estado é atualizado, o React agenda uma nova renderização do componente.

## 2. useState

O `useState` é um Hook do React utilizado para criar e gerenciar estados dentro de componentes funcionais.

Primeiro, precisamos importá-lo:

    import { useState } from 'react';

Sua estrutura básica é:

    const [valor, setValor] = useState(0);

Entendendo cada parte:

| Elemento | Significado |
|---|---|
| valor | Armazena o valor atual do estado. |
| setValor | Função utilizada para atualizar o estado. |
| useState(0) | Define o valor inicial como 0. |

O `useState` pode armazenar diferentes tipos de informações, como:

    const [nome, setNome] = useState('');
    const [idade, setIdade] = useState(20);
    const [ativo, setAtivo] = useState(false);

Nesse exemplo:
- `nome` começa como uma string vazia.
- `idade` começa com o valor 20.
- `ativo` começa como false.

**Importante:** Não devemos alterar o estado diretamente. Sempre utilizamos a função responsável por atualizá-lo.

## 3. Criando um contador com useState

Vamos criar um contador que começa em 0 e aumenta quando o usuário pressiona um botão.

### Exemplo:

    import { useState } from 'react';
    import { View, Text, Button } from 'react-native';

    export default function App() {
      const [contador, setContador] = useState(0);

      return (
        <View>
          <Text>Contador: {contador}</Text>

          <Button
            title="Adicionar"
            onPress={() => setContador(contador + 1)}
          />
        </View>
      );
    }

Nesse exemplo:

- `useState(0)`: define o valor inicial do contador.
- `contador`: armazena o valor atual.
- `setContador`: atualiza o estado.
- `onPress`: executa a função quando o botão é pressionado.

### Como funciona a atualização?

1. O usuário pressiona o botão.
2. O evento `onPress` executa a função.
3. `setContador` solicita a atualização do estado.
4. O React agenda uma nova renderização.
5. O componente é renderizado novamente com o valor atualizado.

**Conceito importante:** O React atualiza a interface automaticamente quando um estado é atualizado.

## 4. Atualizando o estado corretamente

Existem duas maneiras comuns de atualizar um estado numérico.

### Primeira forma:

    setContador(contador + 1);

Nesse caso, utilizamos o valor atual do contador para calcular o próximo valor.

### Segunda forma:

    setContador((valorAnterior) => valorAnterior + 1);

Nesse caso, utilizamos uma função que recebe o valor anterior do estado e retorna o próximo.

A segunda abordagem é especialmente útil quando a atualização depende diretamente do valor anterior.

### Exemplo:

    import { useState } from 'react';
    import { View, Text, Button } from 'react-native';

    export default function App() {
      const [contador, setContador] = useState(0);

      return (
        <View>
          <Text>Contador: {contador}</Text>

          <Button
            title="Adicionar"
            onPress={() => setContador(valorAnterior => valorAnterior + 1)}
          />
        </View>
      );
    }

## 5. State vs. Variável comum

Existe uma diferença importante entre uma variável comum e um estado.

### Variável comum:

    let contador = 0;

    contador++;

Alterar uma variável comum não informa ao React que a interface precisa ser atualizada.

### State:

    const [contador, setContador] = useState(0);

    setContador(contador + 1);

Nesse caso, o React identifica a atualização e agenda uma nova renderização do componente.

| Variável comum | State |
|---|---|
| Armazena informações. | Armazena informações. |
| Pode ter seu valor alterado. | É atualizado pela função setter. |
| Não provoca renderização por si só. | Provoca uma nova renderização quando atualizado. |

## 6. Trabalhando com TextInput e useState

O `TextInput` é um componente do React Native utilizado para receber informações digitadas pelo usuário.

É bastante utilizado em:
- Campos de nome.
- E-mail.
- Senha.
- Pesquisa.
- Formulários de cadastro.

### Exemplo:

Vamos criar um campo de texto que armazena o nome digitado pelo usuário e exibe esse nome na tela.

    import { useState } from 'react';
    import { View, Text, TextInput } from 'react-native';

    export default function App() {
      const [nome, setNome] = useState('');

      return (
        <View>
          <Text>Digite seu nome:</Text>

          <TextInput
            placeholder="Seu nome"
            value={nome}
            onChangeText={setNome}
          />

          <Text>Olá, {nome}!</Text>
        </View>
      );
    }

Nesse exemplo:

- `useState('')`: cria um estado inicialmente vazio.
- `placeholder`: define o texto exibido enquanto o campo está vazio.
- `value`: define o conteúdo atual do campo.
- `onChangeText`: captura as alterações no texto.
- `setNome`: atualiza o estado com o texto digitado.

### Entendendo o fluxo:

1. O usuário digita seu nome.
2. O `onChangeText` captura o texto digitado.
3. `setNome` solicita a atualização do estado.
4. O React agenda uma nova renderização.
5. O texto atualizado aparece na tela.

## 7. Controlled Components (Componentes controlados)

Um componente controlado é aquele cujo valor é controlado pelo estado do React.

No exemplo anterior, o `TextInput` é um componente controlado porque utilizamos:

    value={nome}

Para definir o conteúdo do campo, e:

    onChangeText={setNome}

Para atualizar esse conteúdo.

Dessa forma, o estado controla o valor exibido no campo de texto.

Esse padrão é bastante utilizado em formulários de cadastro, login e pesquisa.

## 8. Resumo da aula

| Conceito | Finalidade |
|---|---|
| State | Armazenar informações que podem mudar. |
| useState | Criar estados nos componentes. |
| setState | Atualizar o estado. |
| Renderização | Atualizar a interface conforme o estado. |
| TextInput | Receber informações digitadas pelo usuário. |
| onChangeText | Detectar alterações no texto. |
| value | Definir o valor atual de um campo. |
| Componente controlado | Manter o valor de um componente sincronizado com o estado. |

O gerenciamento de estado é um dos conceitos fundamentais do React Native.

Com `useState`, conseguimos armazenar informações, responder às interações do usuário e atualizar automaticamente a interface do aplicativo.
