import './App.css';
import OnboardingForm from './components/OnboardingForm/OnboardingForm';
import DynamicForm from './components/DynamicForm/DynamicForm';

function App() {
  return (
    <main className="page">
      <OnboardingForm />
      <hr className="page-divider" />
      <DynamicForm />
    </main>
  );
}

export default App;
