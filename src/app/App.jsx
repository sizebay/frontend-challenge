import React, { useState } from 'react';
import Header from '../Components/Header/Header.jsx';
import ProgressBar from '../Components/ProgressBar/ProgressBar.jsx';
import TaskList from '../Components/TaskList/TaskList';
import './styles.css';

function App() {
  const [progress, setProgress] = useState(0);

  return (
    <div className="App">
      <Header />
      <ProgressBar progress={progress} />
      <TaskList setProgress={setProgress} />
    </div>
  );
}

export default App;
