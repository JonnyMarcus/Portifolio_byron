# Aula 03 — Estilização no React Native

## 1. Como funciona a estilização?

No React Native, utilizamos propriedades de estilo para definir a aparência dos componentes, como cores, tamanhos, espaçamentos, alinhamentos e posicionamento.

Diferentemente do React para Web, não utilizamos CSS tradicional em arquivos `.css`.

Podemos estilizar os componentes de duas maneiras:

- Utilizando objetos diretamente na propriedade `style`.
- Utilizando o `StyleSheet`, disponibilizado pelo React Native.

## 2. StyleSheet

O `StyleSheet` é uma ferramenta do React Native utilizada para organizar e gerenciar os estilos dos componentes.

Ele permite separar a estrutura da interface de sua aparência, deixando o código mais organizado e fácil de manter.

### Exemplo:

    import { View, Text, StyleSheet } from 'react-native';

    export default function App() {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Olá, mundo!</Text>
        </View>
      );
    }

    const styles = StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
      },

      title: {
        fontSize: 24,
        color: '#333',
        fontWeight: 'bold',
      },
    });

Nesse exemplo, utilizamos `StyleSheet.create()` para criar um objeto contendo os estilos.

Depois, aplicamos esses estilos aos componentes utilizando a propriedade `style`.

## 3. Principais propriedades de estilo

Existem diversas propriedades para personalizar os componentes.

### Cores e aparência

| Propriedade | Função |
|---|---|
| backgroundColor | Define a cor de fundo. |
| color | Define a cor do texto. |
| opacity | Define a transparência. |
| borderColor | Define a cor da borda. |
| borderWidth | Define a espessura da borda. |
| borderRadius | Arredonda os cantos. |

### Tamanhos

| Propriedade | Função |
|---|---|
| width | Define a largura. |
| height | Define a altura. |
| minWidth | Define a largura mínima. |
| maxWidth | Define a largura máxima. |
| minHeight | Define a altura mínima. |
| maxHeight | Define a altura máxima. |

### Textos

| Propriedade | Função |
|---|---|
| fontSize | Define o tamanho da fonte. |
| fontWeight | Define a espessura da fonte. |
| textAlign | Define o alinhamento do texto. |
| textDecorationLine | Adiciona decoração ao texto. |

## 4. Margin e Padding

Essas duas propriedades são utilizadas para controlar os espaçamentos dos componentes.

**Margin:** define o espaço externo de um componente, separando-o dos elementos ao redor.

**Padding:** define o espaço interno de um componente, entre seu conteúdo e suas bordas.

### Exemplo:

    const styles = StyleSheet.create({
      container: {
        margin: 20,
        padding: 15,
        backgroundColor: '#ddd',
      },
    });

Nesse exemplo:

- `margin: 20` cria um espaçamento externo de 20 unidades.
- `padding: 15` cria um espaçamento interno de 15 unidades.

**Importante:** No React Native, os valores numéricos de dimensões e espaçamentos são interpretados como unidades independentes de densidade (dp), não como pixels físicos.

## 5. Flexbox

O Flexbox é um sistema de layout utilizado para organizar e posicionar componentes na interface.

Ele permite distribuir elementos horizontalmente ou verticalmente, controlar alinhamentos e aproveitar o espaço disponível.

No React Native, o Flexbox é muito utilizado para construir layouts responsivos.

### Principais propriedades

| Propriedade | Função |
|---|---|
| flex | Controla como o componente ocupa o espaço disponível. |
| flexDirection | Define a direção dos elementos. |
| justifyContent | Alinha os elementos no eixo principal. |
| alignItems | Alinha os elementos no eixo transversal. |
| flexWrap | Permite que os elementos quebrem para outra linha. |
| gap | Define o espaçamento entre elementos. |

### flexDirection

Define a direção em que os componentes serão organizados.

Existem quatro valores principais:

- `column`: organiza os elementos verticalmente.
- `row`: organiza os elementos horizontalmente.
- `column-reverse`: organiza verticalmente em ordem inversa.
- `row-reverse`: organiza horizontalmente em ordem inversa.

No React Native, o valor padrão é `column`.

### justifyContent

Controla o alinhamento dos elementos no eixo principal.

Principais valores:

- `flex-start`: posiciona no início.
- `center`: posiciona no centro.
- `flex-end`: posiciona no final.
- `space-between`: distribui o espaço entre os elementos.
- `space-around`: distribui espaços ao redor dos elementos.
- `space-evenly`: distribui espaços iguais entre os elementos e as extremidades.

### alignItems

Controla o alinhamento dos elementos no eixo transversal.

Principais valores:

- `flex-start`: alinha no início.
- `center`: alinha no centro.
- `flex-end`: alinha no final.
- `stretch`: estica os elementos para ocupar o espaço disponível, quando possível.

## 6. Utilizando flex: 1

A propriedade `flex: 1` faz com que um componente ocupe o espaço disponível dentro de seu contêiner, considerando a distribuição do Flexbox.

É muito utilizada para fazer uma tela ocupar toda a área disponível.

### Exemplo:

    import { View, Text, StyleSheet } from 'react-native';

    export default function App() {
      return (
        <View style={styles.container}>
          <Text>Minha primeira tela</Text>
        </View>
      );
    }

    const styles = StyleSheet.create({
      container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
      },
    });

Nesse exemplo:

- `flex: 1` faz o contêiner ocupar o espaço disponível.
- `justifyContent: 'center'` centraliza o conteúdo no eixo principal.
- `alignItems: 'center'` centraliza o conteúdo no eixo transversal.

Como o `flexDirection` padrão é `column`, o eixo principal é vertical e o transversal é horizontal.

---

## 7. Resumo da aula

Nesta aula aprendemos:

- StyleSheet: organizar os estilos.
- backgroundColor: definir cores de fundo.
- width e height: controlar dimensões.
- margin: controlar espaçamento externo.
- padding: controlar espaçamento interno.
- Flexbox: organizar os componentes.
- flexDirection: definir a direção dos elementos.
- justifyContent: alinhar no eixo principal.
- alignItems: alinhar no eixo transversal.
- flex: 1: ocupar o espaço disponível.

A estilização é fundamental para construir interfaces organizadas, responsivas e visualmente agradáveis no React Native.
