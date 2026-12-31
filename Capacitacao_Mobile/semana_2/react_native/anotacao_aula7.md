# Aula 07 — useEffect e Ciclo de Vida dos Componentes

## 1. O que é useEffect?

O `useEffect` é um Hook do React utilizado para executar efeitos colaterais (*side effects*) dentro de componentes.

Mas o que são efeitos colaterais?

São tarefas que acontecem fora do processo normal de renderização da interface.

Exemplos:
- Buscar dados de uma API.
- Criar temporizadores.
- Monitorar alterações em determinados valores.
- Adicionar e remover eventos.
- Executar tarefas quando um componente aparece na tela.

Para utilizar o `useEffect`, precisamos importá-lo:

    import { useEffect } from 'react';

## 2. Como funciona o useEffect?

Sua estrutura básica é:

    useEffect(() => {
      // Código executado pelo efeito
    }, []);

O `useEffect` recebe dois argumentos:

- **Função:** contém o código que será executado.
- **Array de dependências:** define quando o efeito será executado novamente.

O comportamento depende diretamente desse array.

## 3. Executando apenas quando o componente é montado

Quando utilizamos um array vazio `[]`, o efeito é executado após a montagem inicial do componente.

Exemplo:

    import { useEffect } from 'react';
    import { View, Text } from 'react-native';

    export default function App() {

      useEffect(() => {
        console.log('Componente carregado!');
      }, []);

      return (
        <View>
          <Text>Olá, React Native!</Text>
        </View>
      );
    }

Nesse exemplo:
- O componente é renderizado.
- O `useEffect` é executado.
- A mensagem aparece no console.

**Importante:** em ambientes de desenvolvimento com Strict Mode, o React pode executar efeitos mais de uma vez para identificar problemas. Isso não significa necessariamente que seu código esteja errado.

## 4. Executando quando um estado muda

Podemos informar ao `useEffect` quais valores queremos monitorar.

Exemplo:

    import { useState, useEffect } from 'react';
    import { View, Text, Button } from 'react-native';

    export default function App() {
      const [contador, setContador] = useState(0);

      useEffect(() => {
        console.log('Contador atualizado:', contador);
      }, [contador]);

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
- O contador começa em `0`.
- Quando o botão é pressionado, o estado muda.
- O componente é renderizado novamente.
- O `useEffect` percebe a alteração e executa sua função.

## 5. Diferença entre os arrays de dependências

Existem três formas principais de utilizar o `useEffect`.

**Sem array de dependências:**

    useEffect(() => {
      console.log('Executado após cada renderização');
    });

Executa após cada renderização do componente.

**Com array vazio:**

    useEffect(() => {
      console.log('Executado na montagem');
    }, []);

Executa após a montagem inicial.

**Com dependências:**

    useEffect(() => {
      console.log('O contador mudou');
    }, [contador]);

Executa após a montagem inicial e quando `contador` muda.

| Estrutura | Quando executa? |
|---|---|
| `useEffect(() => {})` | Após cada renderização |
| `useEffect(() => {}, [])` | Após a montagem inicial |
| `useEffect(() => {}, [valor])` | Na montagem e quando `valor` muda |

## 6. O que é Cleanup?

O Cleanup é uma função de limpeza executada quando um efeito precisa ser encerrado ou antes de ser executado novamente.

É muito útil para:
- Cancelar temporizadores.
- Remover eventos.
- Encerrar assinaturas.
- Evitar operações desnecessárias.

Exemplo:

    import { useEffect } from 'react';
    import { View, Text } from 'react-native';

    export default function App() {

      useEffect(() => {
        console.log('Componente montado');

        return () => {
          console.log('Componente desmontado');
        };
      }, []);

      return (
        <View>
          <Text>Olá!</Text>
        </View>
      );
    }

Nesse exemplo:
- O primeiro `console.log` é executado após a montagem.
- A função retornada é executada quando o componente é desmontado.

**Atenção:** o Cleanup também é executado antes de um efeito ser repetido por causa da alteração de suas dependências.

## 7. Exemplo prático: utilizando setInterval

Podemos utilizar o `useEffect` para criar um temporizador.

Exemplo:

    import { useState, useEffect } from 'react';
    import { View, Text } from 'react-native';

    export default function App() {
      const [segundos, setSegundos] = useState(0);

      useEffect(() => {
        const intervalo = setInterval(() => {
          setSegundos((valorAnterior) => valorAnterior + 1);
        }, 1000);

        return () => {
          clearInterval(intervalo);
        };
      }, []);

      return (
        <View>
          <Text>Tempo: {segundos} segundos</Text>
        </View>
      );
    }

Entendendo o código:

- `setInterval()` executa uma função a cada intervalo de tempo.
- `1000` representa 1000 milissegundos, ou seja, 1 segundo.
- `setSegundos()` atualiza o estado.
- `valorAnterior` representa o valor atual do estado.
- `clearInterval()` encerra o temporizador.

O Cleanup garante que o temporizador seja encerrado quando o componente for desmontado.

## 8. Ciclo de vida dos componentes

O ciclo de vida representa as diferentes etapas pelas quais um componente passa durante sua existência.

Podemos dividir em três momentos:

**1. Montagem (Mount)**

O componente aparece pela primeira vez na tela.

**2. Atualização (Update)**

O componente é renderizado novamente devido a alterações em seu estado ou propriedades.

**3. Desmontagem (Unmount)**

O componente é removido da tela.

O `useEffect` permite executar tarefas relacionadas a esses momentos.

## 9. Resumo da aula

| Conceito | Para que serve |
|---|---|
| `useEffect` | Executar efeitos colaterais |
| `[]` | Executar após a montagem inicial |
| `[valor]` | Monitorar alterações de um valor |
| Sem dependências | Executar após cada renderização |
| Cleanup | Limpar recursos e encerrar efeitos |
| `setInterval()` | Executar uma função repetidamente |
| `clearInterval()` | Encerrar um intervalo |

**O que você aprendeu:**

- O que são efeitos colaterais.
- Como utilizar o `useEffect`.
- Como monitorar alterações de estado.
- Como funciona o array de dependências.
- O que é Cleanup.
- Como criar temporizadores.
- As etapas do ciclo de vida de um componente.
