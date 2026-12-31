# Aula 08 — Navegação entre Telas com Expo Router

## 1. O que é navegação?

A navegação permite que o usuário transite entre diferentes telas de um aplicativo.

Por exemplo, em um aplicativo de barbearia, podemos ter:

- Tela inicial.
- Tela de login.
- Tela de cadastro.
- Tela de barbearias.
- Tela de agendamento.
- Tela de perfil.

Cada tela representa uma parte da aplicação.

No React Native, podemos utilizar bibliotecas de navegação para controlar essas transições.

Como estamos utilizando Expo, vamos estudar o **Expo Router**.

## 2. O que é Expo Router?

O Expo Router é uma biblioteca de navegação baseada em arquivos e pastas.

Isso significa que a estrutura de diretórios do projeto determina as rotas disponíveis no aplicativo.

Por exemplo:

    app/
    ├── _layout.tsx
    ├── index.tsx
    ├── login.tsx
    └── cadastro.tsx

Nesse exemplo:

- `index.tsx`: representa a tela inicial.
- `login.tsx`: representa a tela de login.
- `cadastro.tsx`: representa a tela de cadastro.
- `_layout.tsx`: define a estrutura de navegação das telas.

Uma vantagem é que não precisamos configurar manualmente cada rota.

## 3. Criando a primeira navegação

Vamos imaginar que temos duas telas:

**index.tsx**

    import { View, Text, Button } from 'react-native';
    import { router } from 'expo-router';

    export default function Home() {
      return (
        <View>
          <Text>Tela inicial</Text>

          <Button
            title="Ir para Login"
            onPress={() => router.push('/login')}
          />
        </View>
      );
    }

**login.tsx**

    import { View, Text } from 'react-native';

    export default function Login() {
      return (
        <View>
          <Text>Tela de Login</Text>
        </View>
      );
    }

Nesse exemplo:

- O usuário abre o aplicativo.
- A tela inicial é exibida.
- Ao pressionar o botão, executamos `router.push('/login')`.
- O aplicativo navega para a tela de login.

## 4. Principais métodos de navegação

O Expo Router disponibiliza diferentes métodos para controlar a navegação.

**router.push()**

Adiciona uma nova tela ao histórico de navegação.

    router.push('/login');

**router.replace()**

Substitui a tela atual por outra, sem adicionar uma nova entrada ao histórico.

    router.replace('/home');

**router.back()**

Retorna para a tela anterior.

    router.back();

Esses métodos são úteis em diferentes situações.

Por exemplo:
- `push()`: abrir uma tela de cadastro.
- `replace()`: redirecionar após um login.
- `back()`: voltar para a tela anterior.

## 5. O que é Stack Navigation?

Stack Navigation é um modelo de navegação em que as telas são organizadas como uma pilha.

Imagine uma pilha de pratos:

- Você começa com a tela inicial.
- Abre a tela de login.
- Depois abre a tela de cadastro.

Cada nova tela é adicionada ao topo da pilha.

Quando você utiliza `router.back()`, retorna à tela anterior.

O Expo Router permite configurar esse comportamento utilizando o componente `Stack`.

Exemplo de `_layout.tsx`:

    import { Stack } from 'expo-router';

    export default function Layout() {
      return (
        <Stack>
          <Stack.Screen
            name="index"
            options={{ title: 'Início' }}
          />

          <Stack.Screen
            name="login"
            options={{ title: 'Login' }}
          />
        </Stack>
      );
    }

## 6. O que são Tabs?

Tabs são abas de navegação que permitem alternar entre diferentes seções do aplicativo.

É muito comum encontrar esse tipo de navegação em aplicativos como Instagram e Spotify.

Exemplo de estrutura:

    app/
    ├── _layout.tsx
    └── (tabs)/
        ├── _layout.tsx
        ├── index.tsx
        ├── perfil.tsx
        └── configuracoes.tsx

Dentro de `(tabs)/_layout.tsx`:

    import { Tabs } from 'expo-router';

    export default function TabLayout() {
      return (
        <Tabs>
          <Tabs.Screen
            name="index"
            options={{ title: 'Início' }}
          />

          <Tabs.Screen
            name="perfil"
            options={{ title: 'Perfil' }}
          />

          <Tabs.Screen
            name="configuracoes"
            options={{ title: 'Configurações' }}
          />
        </Tabs>
      );
    }

Nesse exemplo, o aplicativo terá três abas:

- Início.
- Perfil.
- Configurações.

O usuário poderá alternar entre elas pela barra de navegação inferior.

## 7. Passando parâmetros entre telas

Em alguns casos, precisamos enviar informações de uma tela para outra.

Por exemplo, imagine que o usuário selecionou uma barbearia e queremos enviar o identificador dela para a tela de detalhes.

Podemos utilizar parâmetros na rota.

**Tela inicial:**

    import { View, Button } from 'react-native';
    import { router } from 'expo-router';

    export default function Home() {
      return (
        <View>
          <Button
            title="Ver barbearia"
            onPress={() => router.push('/detalhes/10')}
          />
        </View>
      );
    }

**Estrutura de pastas:**

    app/
    ├── index.tsx
    └── detalhes/
        └── [id].tsx

**Tela de detalhes:**

    import { View, Text } from 'react-native';
    import { useLocalSearchParams } from 'expo-router';

    export default function Detalhes() {
      const { id } = useLocalSearchParams();

      return (
        <View>
          <Text>ID da barbearia: {id}</Text>
        </View>
      );
    }

Nesse exemplo:

- `[id].tsx` representa uma rota dinâmica.
- O número `10` é enviado pela navegação.
- `useLocalSearchParams()` recupera o parâmetro.
- A tela recebe o identificador da barbearia.

## 8. Resumo da aula

| Conceito | Para que serve |
|---|---|
| Expo Router | Gerenciar a navegação entre telas |
| `index.tsx` | Representar a rota inicial de uma pasta |
| `router.push()` | Navegar para outra tela |
| `router.replace()` | Substituir a tela atual |
| `router.back()` | Voltar para a tela anterior |
| Stack | Organizar telas em uma pilha |
| Tabs | Criar navegação por abas |
| `[id].tsx` | Criar rotas dinâmicas |
| `useLocalSearchParams()` | Recuperar parâmetros da rota |

**O que você aprendeu:**

- O que é navegação em aplicativos.
- Como funciona o Expo Router.
- Como criar e organizar rotas.
- Como navegar entre telas.
- A diferença entre Stack e Tabs.
- Como passar parâmetros entre telas.
