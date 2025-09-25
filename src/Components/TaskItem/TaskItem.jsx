// TaskItem.jsx
import React, { useState } from 'react';
import { Tooltip, TaskContainer, Button, Checkbox, ButtonGroup } from './styles';

const TaskItem = ({ task, onComplete, onDelete }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isActive, setIsActive] = useState(false);
  
  const handleClick = (e) => {
    // Evita que o clique nos botões triggers o toggle
    if (e.target.tagName !== 'BUTTON') {
      setShowTooltip(!showTooltip);
      setIsActive(!isActive);
    }
  };

  const handleButtonClick = (action, e) => {
    e.stopPropagation();
    action();
  };

  return (
    <TaskContainer onClick={handleClick}>
      {showTooltip && <Tooltip>Edit task</Tooltip>}
      <Checkbox type="checkbox" checked={task.completed} onChange={onComplete} />
      <span
        style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
      >
        {task.text}
      </span>
      <ButtonGroup show={isActive}>
        <Button 
          onClick={(e) => handleButtonClick(onDelete, e)} 
          style={{ backgroundColor: 'red' }}
        >
          ×
        </Button>
        <Button 
          onClick={(e) => handleButtonClick(onComplete, e)} 
          style={{ backgroundColor: 'green' }}
        >
          ✓
        </Button>
      </ButtonGroup>
    </TaskContainer>
  );
};

export default TaskItem;
