# Aula 09 — Consumo de APIs e Armazenamento no React Native

## 1. O que é uma API?

API significa *Application Programming Interface* (Interface de Programação de Aplicações).

É uma forma de comunicação entre diferentes sistemas.

Imagine que você está desenvolvendo um aplicativo de barbearia.

Seu aplicativo precisa buscar:
- Informações das barbearias.
- Lista de serviços.
- Horários disponíveis.
- Dados dos usuários.

Essas informações podem estar armazenadas em um servidor.

A API permite que seu aplicativo solicite essas informações e receba respostas.

### Como funciona essa comunicação?

1. O aplicativo faz uma requisição.
2. O servidor recebe a solicitação.
3. O servidor processa a requisição.
4. A API retorna uma resposta.
5. O aplicativo utiliza os dados recebidos.

## 2. O que é HTTP?

HTTP é um protocolo utilizado para comunicação entre clientes e servidores.

Quando seu aplicativo consome uma API, normalmente utiliza métodos HTTP para realizar operações.

Os principais métodos são:

| Método | Finalidade |
|---|---|
| GET | Buscar informações |
| POST | Enviar informações |
| PUT | Atualizar informações |
| PATCH | Atualizar parcialmente |
| DELETE | Excluir informações |

Exemplos:

- GET: buscar uma lista de barbearias.
- POST: cadastrar um usuário.
- PUT: atualizar os dados de um perfil.
- DELETE: excluir um agendamento.

## 3. O que é JSON?

JSON significa *JavaScript Object Notation*.

É um formato utilizado para transmitir e organizar dados entre sistemas.

Exemplo:

    {
      "id": 1,
      "nome": "Jonny",
      "idade": 20,
      "profissao": "Desenvolvedor"
    }

Nesse exemplo, temos um objeto com quatro propriedades.

As APIs frequentemente retornam informações nesse formato.

## 4. O que é Fetch?

O `fetch()` é uma função do JavaScript utilizada para realizar requisições HTTP.

Com ela, podemos buscar informações de uma API.

Exemplo:

    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        console.log(data);
      })
      .catch(error => {
        console.log(error);
      });

Entendendo o código:

- `fetch()`: realiza a requisição.
- `response`: representa a resposta recebida.
- `.json()`: converte o conteúdo da resposta para um objeto JavaScript.
- `data`: contém os dados recebidos.
- `.catch()`: captura erros ocorridos durante a operação.

## 5. Utilizando Async e Await

Existe outra maneira de trabalhar com requisições: utilizando `async` e `await`.

Essa abordagem permite escrever código assíncrono de maneira mais organizada.

Exemplo:

    async function buscarUsuarios() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        const data = await response.json();

        console.log(data);

      } catch (error) {
        console.log('Erro ao buscar usuários:', error);
      }
    }

    buscarUsuarios();

Entendendo:

- `async`: declara uma função assíncrona.
- `await`: espera uma operação assíncrona terminar.
- `try`: executa o código que pode apresentar erros.
- `catch`: captura os erros.

**Importante:** `await` só pode ser utilizado dentro de uma função `async`, salvo em contextos que permitem Top-Level Await.

## 6. Utilizando API com useEffect e useState

Agora vamos juntar os conhecimentos das aulas anteriores.

Podemos utilizar:
- `useState` para armazenar os dados recebidos.
- `useEffect` para buscar os dados quando o componente for montado.
- `fetch` para realizar a requisição.

Exemplo:

    import { useState, useEffect } from 'react';
    import { View, Text, ActivityIndicator } from 'react-native';

    export default function App() {
      const [usuarios, setUsuarios] = useState([]);
      const [carregando, setCarregando] = useState(true);

      useEffect(() => {
        async function buscarUsuarios() {
          try {
            const response = await fetch(
              'https://jsonplaceholder.typicode.com/users'
            );

            if (!response.ok) {
              throw new Error('Erro na requisição');
            }

            const data = await response.json();

            setUsuarios(data);

          } catch (error) {
            console.log(error);

          } finally {
            setCarregando(false);
          }
        }

        buscarUsuarios();
      }, []);

      if (carregando) {
        return <ActivityIndicator size="large" />;
      }

      return (
        <View>
          {usuarios.map((usuario) => (
            <Text key={usuario.id}>
              {usuario.name}
            </Text>
          ))}
        </View>
      );
    }

Nesse exemplo:

1. O componente começa com uma lista vazia.
2. O `useEffect` executa a função de busca.
3. O `fetch` solicita os usuários à API.
4. Os dados são armazenados com `setUsuarios()`.
5. O componente é renderizado novamente.
6. Os usuários aparecem na tela.

Também utilizamos `ActivityIndicator` para mostrar um indicador de carregamento enquanto os dados são buscados.

## 7. O que é armazenamento local?

O armazenamento local permite salvar informações diretamente no dispositivo do usuário.

Isso significa que alguns dados podem continuar disponíveis mesmo depois que o aplicativo for fechado.

Exemplos:
- Preferências do usuário.
- Configurações do aplicativo.
- Informações simples.
- Dados que precisam ficar disponíveis offline.

No React Native com Expo, podemos utilizar o **AsyncStorage**.

## 8. Conhecendo o AsyncStorage

O AsyncStorage é uma biblioteca que permite armazenar informações de maneira persistente no dispositivo.

Diferentemente do `useState`, os dados armazenados no AsyncStorage continuam salvos mesmo depois que o aplicativo é fechado.

Para instalar:

    npx expo install @react-native-async-storage/async-storage

Importando:

    import AsyncStorage from '@react-native-async-storage/async-storage';

### Salvando informações

    await AsyncStorage.setItem('nome', 'Jonny');

Nesse exemplo:
- `setItem()` salva uma informação.
- `'nome'` é a chave utilizada para identificar o dado.
- `'Jonny'` é o valor armazenado.

### Recuperando informações

    const nome = await AsyncStorage.getItem('nome');

O método `getItem()` recupera uma informação utilizando sua chave.

### Removendo informações

    await AsyncStorage.removeItem('nome');

O método `removeItem()` remove uma informação armazenada.

### Armazenando objetos

O AsyncStorage trabalha com strings.

Por isso, quando precisamos armazenar objetos, utilizamos `JSON.stringify()`.

Exemplo:

    const usuario = {
      nome: 'Jonny',
      idade: 20
    };

    await AsyncStorage.setItem(
      'usuario',
      JSON.stringify(usuario)
    );

Para recuperar:

    const dados = await AsyncStorage.getItem('usuario');

    const usuario = dados ? JSON.parse(dados) : null;

Entendendo:

- `JSON.stringify()`: transforma um objeto em texto JSON.
- `JSON.parse()`: transforma o texto JSON novamente em objeto.

**Atenção:** AsyncStorage não é indicado para armazenar senhas, tokens sensíveis ou informações confidenciais. Para isso, utilize armazenamento seguro, como o `expo-secure-store`.

## 9. Diferença entre useState e AsyncStorage

Esses dois recursos possuem finalidades diferentes.

| Característica | useState | AsyncStorage |
|---|---|---|
| Finalidade | Gerenciar estado | Armazenar dados |
| Duração | Enquanto o estado existir no componente | Persiste após fechar o aplicativo |
| Atualiza a interface | Sim | Não automaticamente |
| Armazenamento | Memória | Dispositivo |
| Uso | Contadores, formulários e estados | Preferências e dados persistentes |

**Importante:** eles podem trabalhar juntos. O AsyncStorage salva os dados, enquanto o useState mantém os valores disponíveis para a interface.

## 10. Resumo da aula

| Conceito | Para que serve |
|---|---|
| API | Permitir comunicação entre sistemas |
| HTTP | Protocolo de comunicação |
| GET | Buscar informações |
| POST | Enviar informações |
| JSON | Organizar e transmitir dados |
| fetch() | Realizar requisições HTTP |
| async/await | Trabalhar com operações assíncronas |
| useEffect | Executar a busca de dados |
| useState | Armazenar dados na interface |
| AsyncStorage | Salvar informações no dispositivo |
| JSON.stringify() | Converter objeto em texto JSON |
| JSON.parse() | Converter texto JSON em objeto |

**O que você aprendeu:**

- O que são APIs e como funcionam.
- Como funcionam os métodos HTTP.
- O que é JSON.
- Como realizar requisições com `fetch()`.
- Como utilizar `async` e `await`.
- Como consumir APIs utilizando Hooks.
- Como armazenar informações com AsyncStorage.
- A diferença entre estado e armazenamento persistente.
