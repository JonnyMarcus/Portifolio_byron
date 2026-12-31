# Aula 02 — Componentes Fundamentais do React Native

## 1. O que são componentes?

No React Native, os componentes são blocos utilizados para construir a interface de um aplicativo.

Cada componente possui uma responsabilidade, como exibir textos, imagens, organizar elementos ou permitir a interação do usuário.

Podemos combinar vários componentes para construir uma tela completa.

Os principais componentes básicos são:

- View
- Text
- Image
- ScrollView

## 2. View

O `View` é um dos componentes mais utilizados no React Native.

Ele funciona como um contêiner, permitindo agrupar e organizar outros componentes.

É semelhante à tag `div` do HTML.

Podemos utilizar o `View` para:
- Criar estruturas de layout.
- Agrupar componentes.
- Organizar elementos na tela.
- Aplicar estilos e espaçamentos.

### Exemplo:

    import { View, Text } from 'react-native';

    export default function App() {
      return (
        <View>
          <Text>Olá, mundo!</Text>
          <Text>Estou aprendendo React Native.</Text>
        </View>
      );
    }

Nesse exemplo, o `View` agrupa dois componentes `Text`.

## 3. Text

O componente `Text` é utilizado para exibir textos na interface do aplicativo.

Diferentemente do HTML, no React Native não podemos simplesmente escrever um texto diretamente dentro de um `View`. Precisamos utilizar o componente `Text`.

Podemos utilizá-lo para:
- Títulos.
- Descrições.
- Legendas.
- Informações.
- Mensagens.

### Exemplo:

    import { View, Text } from 'react-native';

    export default function App() {
      return (
        <View>
          <Text>Meu aplicativo</Text>
          <Text>Bem-vindo!</Text>
        </View>
      );
    }

## 4. Image

O componente `Image` é utilizado para exibir imagens no aplicativo.

Podemos carregar imagens de duas maneiras principais:

**Imagem local:** quando o arquivo está dentro do projeto.

**Imagem remota:** quando a imagem está disponível através de uma URL.

### Exemplo com imagem local:

    import { View, Image } from 'react-native';

    export default function App() {
      return (
        <View>
          <Image
            source={require('./assets/imagem.png')}
            style={{ width: 200, height: 200 }}
          />
        </View>
      );
    }

### Exemplo com imagem remota:

    import { View, Image } from 'react-native';

    export default function App() {
      return (
        <View>
          <Image
            source={{ uri: 'https://example.com/imagem.png' }}
            style={{ width: 200, height: 200 }}
          />
        </View>
      );
    }

**Importante:** Para exibir uma imagem, precisamos definir suas dimensões, como largura (`width`) e altura (`height`).

## 5. ScrollView

O `ScrollView` é utilizado quando o conteúdo de uma tela ultrapassa o espaço disponível no dispositivo.

Ele permite que o usuário deslize a tela para visualizar o restante do conteúdo.

É muito utilizado em:
- Telas de cadastro.
- Páginas de produtos.
- Listas pequenas.
- Páginas de configurações.
- Telas com formulários.

### Exemplo:

    import { ScrollView, Text } from 'react-native';

    export default function App() {
      return (
        <ScrollView>
          <Text>Primeiro conteúdo</Text>
          <Text>Segundo conteúdo</Text>
          <Text>Terceiro conteúdo</Text>
          <Text>Quarto conteúdo</Text>
          <Text>Quinto conteúdo</Text>
        </ScrollView>
      );
    }

O usuário poderá deslizar a tela para visualizar todos os textos.

**Importante:** Para listas muito grandes e dinâmicas, geralmente utilizamos o `FlatList`, que será estudado posteriormente.

---

## 6. Resumo dos componentes

| Componente | Finalidade |
|---|---|
| View | Agrupar e organizar elementos. |
| Text | Exibir textos. |
| Image | Exibir imagens. |
| ScrollView | Permitir rolagem do conteúdo. |

Esses componentes são a base para construir interfaces no React Native. Combinando-os, conseguimos criar desde telas simples até interfaces completas de aplicativos.
