import Router from './routing/Router';
import { TodoProvider } from '@/entities/todo';
import TasksPage from '@/pages/TasksPage';
import TaskPage from '@/pages/TaskPage';
import NotFoundPage from '@/pages/NotFoundPage';


function App() {
  const routes = {
    '/': TasksPage,
    '/tasks/:id': TaskPage,
    '*': NotFoundPage,
  };

  return (
    <TodoProvider>
      <Router routes={routes}/>
    </TodoProvider>
  )
}

export default App
