import Todos from './comaponent/Todos';
import NewTodo from './comaponent/NewTodo';
import TodosContextProvider from './store/todos-contex';

function App() {


  return (
    <TodosContextProvider>
      <NewTodo />
      <Todos />
    </TodosContextProvider>
  );
}

export default App;
