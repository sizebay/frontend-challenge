import React, { useState } from 'react';
import { InputContainer, AddButton, Input, IconContainer } from './styles';
import { FaPlus } from 'react-icons/fa';

const AddTask = ({ onAdd }) => {
  const [newTask, setNewTask] = useState('');

  const handleAddTask = () => {
    if (newTask.trim()) {
      onAdd(newTask);
      setNewTask('');
    }
  };

  return (
    <InputContainer>
      <Input
        type="text"
        placeholder="Add new item..."
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <AddButton onClick={handleAddTask}>
        <IconContainer>
          <FaPlus />
        </IconContainer>
      </AddButton>
    </InputContainer>
  );
};

export default AddTask;
