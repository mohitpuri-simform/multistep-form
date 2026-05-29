import { Suspense, useState } from 'react';
import './App.css';
import OnboardingForm from './components/OnboardingForm/OnboardingForm';

function App() {
  const [val, setVal] = useState('');

  return (
    <main>
      <OnboardingForm />
      <input type="text" onChange={(e) => setVal(e.target.value)} value={val} />
      <Suspense fallback={<div>Loading...</div>}></Suspense>
    </main>
  );
}

export default App;
