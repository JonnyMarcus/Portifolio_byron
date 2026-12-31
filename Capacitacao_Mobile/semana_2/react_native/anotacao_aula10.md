# Aula 10 — Projeto Prático Completo com React Native

## 1. O que vamos construir?

Vamos desenvolver um aplicativo de tarefas.

O aplicativo permitirá:

- Visualizar tarefas cadastradas.
- Adicionar novas tarefas.
- Marcar tarefas como concluídas.
- Excluir tarefas.
- Armazenar tarefas no dispositivo.

Durante o desenvolvimento, vamos utilizar conceitos estudados nas aulas anteriores.

## 2. Estrutura do projeto

Antes de começar, precisamos organizar os arquivos.

Uma boa estrutura inicial seria:

    app/
    ├── _layout.tsx
    ├── index.tsx
    └── adicionar.tsx

    components/
    └── TaskItem.tsx

    types/
    └── Task.ts

    hooks/
    └── useTasks.ts

Entendendo cada diretório:

- `app/`: contém as telas e rotas do aplicativo.
- `components/`: contém componentes reutilizáveis.
- `types/`: contém definições de tipos TypeScript.
- `hooks/`: contém Hooks personalizados.

Essa organização ajuda a separar responsabilidades e facilita a manutenção.

## 3. Criando um tipo para as tarefas

Como estamos utilizando TypeScript, podemos definir a estrutura de uma tarefa.

Arquivo `types/Task.ts`:

    export type Task = {
      id: string;
      title: string;
      completed: boolean;
    };

Nesse exemplo, cada tarefa possui:

- `id`: identificador único.
- `title`: título da tarefa.
- `completed`: indica se a tarefa foi concluída.

Criar tipos ajuda a evitar erros e deixa mais claro quais informações cada parte do aplicativo precisa receber.

## 4. Criando um componente reutilizável

Agora vamos criar um componente responsável por exibir uma tarefa.

Arquivo `components/TaskItem.tsx`:

    import { View, Text, Pressable } from 'react-native';
    import { Task } from '../types/Task';

    type Props = {
      task: Task;
      onToggle: (id: string) => void;
      onDelete: (id: string) => void;
    };

    export default function TaskItem({
      task,
      onToggle,
      onDelete
    }: Props) {
      return (
        <View>
          <Pressable onPress={() => onToggle(task.id)}>
            <Text>
              {task.completed ? '✅' : '⬜'} {task.title}
            </Text>
          </Pressable>

          <Pressable onPress={() => onDelete(task.id)}>
            <Text>Excluir</Text>
          </Pressable>
        </View>
      );
    }

Nesse componente:

- Recebemos uma tarefa por meio de `props`.
- `onToggle` permite alterar seu estado.
- `onDelete` permite excluir a tarefa.
- `Pressable` permite detectar interações do usuário.

Perceba que o componente não controla diretamente a lista. Ele apenas recebe informações e comunica as ações realizadas.

## 5. Gerenciando as tarefas com um Hook personalizado

Agora precisamos criar uma lógica responsável por gerenciar as tarefas.

Arquivo `hooks/useTasks.ts`:

    import { useState, useEffect } from 'react';
    import AsyncStorage from '@react-native-async-storage/async-storage';
    import { Task } from '../types/Task';

    export function useTasks() {
      const [tasks, setTasks] = useState<Task[]>([]);

      useEffect(() => {
        async function carregarTarefas() {
          const dados = await AsyncStorage.getItem('tasks');

          if (dados) {
            setTasks(JSON.parse(dados));
          }
        }

        carregarTarefas();
      }, []);

      useEffect(() => {
        AsyncStorage.setItem('tasks', JSON.stringify(tasks));
      }, [tasks]);

      function adicionarTarefa(title: string) {
        const novaTarefa: Task = {
          id: Date.now().toString(),
          title,
          completed: false
        };

        setTasks((tarefasAnteriores) => [
          ...tarefasAnteriores,
          novaTarefa
        ]);
      }

      function alternarTarefa(id: string) {
        setTasks((tarefasAnteriores) =>
          tarefasAnteriores.map((task) =>
            task.id === id
              ? { ...task, completed: !task.completed }
              : task
          )
        );
      }

      function excluirTarefa(id: string) {
        setTasks((tarefasAnteriores) =>
          tarefasAnteriores.filter((task) => task.id !== id)
        );
      }

      return {
        tasks,
        adicionarTarefa,
        alternarTarefa,
        excluirTarefa
      };
    }

Vamos entender os conceitos utilizados:

- `useState`: armazena a lista de tarefas.
- `useEffect`: carrega as tarefas quando o Hook é utilizado.
- `AsyncStorage`: mantém os dados salvos no dispositivo.
- `map()`: percorre a lista e atualiza uma tarefa.
- `filter()`: cria uma nova lista sem a tarefa excluída.
- `...`: operador spread, utilizado para copiar os elementos de um array ou objeto.

Esse Hook personalizado concentra a lógica de gerenciamento das tarefas.

**Observação:** em um aplicativo de produção, precisamos tratar erros de armazenamento e evitar que uma gravação inicial de uma lista vazia sobrescreva dados antes de terminar o carregamento.

## 6. Criando a tela inicial

Agora vamos utilizar o Hook e o componente que criamos.

Arquivo `app/index.tsx`:

    import { View, Text, FlatList } from 'react-native';
    import { Link } from 'expo-router';

    import TaskItem from '../components/TaskItem';
    import { useTasks } from '../hooks/useTasks';

    export default function Home() {
      const {
        tasks,
        alternarTarefa,
        excluirTarefa
      } = useTasks();

      return (
        <View>
          <Text>Minhas tarefas</Text>

          <Link href="/adicionar">
            Adicionar tarefa
          </Link>

          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onToggle={alternarTarefa}
                onDelete={excluirTarefa}
              />
            )}
            ListEmptyComponent={
              <Text>Nenhuma tarefa cadastrada.</Text>
            }
          />
        </View>
      );
    }

Nesse exemplo:

- `useTasks()` fornece os dados e funções.
- `FlatList` apresenta as tarefas.
- `TaskItem` representa cada tarefa.
- `Link` permite navegar para outra tela.
- `ListEmptyComponent` apresenta uma mensagem quando a lista está vazia.

## 7. Criando a tela de cadastro

Agora precisamos permitir que o usuário adicione tarefas.

Arquivo `app/adicionar.tsx`:

    import { useState } from 'react';
    import { View, Text, TextInput, Button } from 'react-native';
    import { router } from 'expo-router';

    export default function Adicionar() {
      const [titulo, setTitulo] = useState('');

      function salvarTarefa() {
        if (!titulo.trim()) {
          return;
        }

        router.back();
      }

      return (
        <View>
          <Text>Nova tarefa</Text>

          <TextInput
            placeholder="Digite sua tarefa"
            value={titulo}
            onChangeText={setTitulo}
          />

          <Button
            title="Salvar"
            onPress={salvarTarefa}
          />
        </View>
      );
    }

**Atenção:** esse exemplo apresenta a estrutura da tela e o controle do formulário, mas ainda não conecta o cadastro ao Hook `useTasks`. Para compartilhar a lista entre as telas, precisamos utilizar um estado compartilhado, como Context API, ou outra estratégia de gerenciamento de estado.

## 8. Como os conceitos se conectam?

Durante o desenvolvimento desse aplicativo, utilizamos praticamente todos os conceitos estudados.

| Conceito | Onde utilizamos |
|---|---|
| Componentes | `TaskItem` |
| Props | Comunicação entre telas e componentes |
| useState | Armazenamento das tarefas |
| useEffect | Carregamento e salvamento |
| Pressable | Interação com tarefas |
| TextInput | Entrada de informações |
| FlatList | Exibição das tarefas |
| map() | Atualização de elementos |
| filter() | Exclusão de tarefas |
| Expo Router | Navegação entre telas |
| AsyncStorage | Persistência dos dados |
| TypeScript | Definição dos tipos |

## 9. Como pensar na arquitetura de um aplicativo?

Um aplicativo não é apenas um conjunto de telas.

Precisamos separar diferentes responsabilidades:

**Interface (UI)**

Responsável pelo que o usuário visualiza e utiliza.

**Lógica de negócio**

Responsável pelas regras e operações do aplicativo.

**Gerenciamento de estado**

Responsável por controlar os dados utilizados pelos componentes.

**Armazenamento**

Responsável por manter informações salvas.

**Navegação**

Responsável por controlar a movimentação entre telas.

Separar essas responsabilidades facilita a organização, manutenção e evolução do projeto.

## 10. Resumo da aula

Nesta aula, vimos como diferentes conceitos do React Native trabalham juntos para formar um aplicativo.

**O que você aprendeu:**

- Como organizar a estrutura de um projeto.
- Como criar componentes reutilizáveis.
- Como utilizar TypeScript.
- Como criar Hooks personalizados.
- Como gerenciar listas de dados.
- Como trabalhar com armazenamento local.
- Como estruturar diferentes telas.
- Como separar responsabilidades dentro de uma aplicação.
