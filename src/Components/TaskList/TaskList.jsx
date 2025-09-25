import React, { useState, useEffect } from 'react';
import Filter from '../Filter/Filter';
import SearchBar from '../SearchBar/SearchBar';
import AddTask from '../AddTask/AddTask';
import TaskItem from '../TaskItem/TaskItem';
import { Container } from './styles';
import { FilterContainer } from './styles';

const TaskList = ({ setProgress }) => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const calculateProgress = () => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.completed).length;
    const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
    setProgress(progress);
  };

  useEffect(() => {
    calculateProgress();
  }, [tasks]);

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const completeTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const editTask = (taskId, newText) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, text: newText } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.text && task.text.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === 'done') return task.completed && matchesSearch;
    if (filter === 'pending') return !task.completed && matchesSearch;
    return matchesSearch;
  });

  const handleFilterChange = (newFilter) => {
    setFilter((prevFilter) => (prevFilter === newFilter ? 'all' : newFilter));
  };

  return (
    <Container>
      <FilterContainer>
        <Filter setFilter={handleFilterChange} />
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </FilterContainer>
      <AddTask onAdd={addTask} />
      {filteredTasks.length > 0 &&
        filteredTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onComplete={() => completeTask(task.id)}
            onDelete={() => deleteTask(task.id)}
            onEdit={editTask}
          />
        ))}
    </Container>
  );
};

export default TaskList;
