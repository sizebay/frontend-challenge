// TaskItem.jsx
import React, { useState } from 'react';
import { 
  Tooltip, 
  TaskContainer, 
  Checkbox, 
  ButtonGroup, 
  CompleteButton, 
  DeleteButton, 
  CompleteIconContainer, 
  DeleteIconContainer 
} from './styles';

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
        <DeleteButton onClick={(e) => handleButtonClick(onDelete, e)}>
          <DeleteIconContainer>
            ×
          </DeleteIconContainer>
        </DeleteButton>
        <CompleteButton onClick={(e) => handleButtonClick(onComplete, e)}>
          <CompleteIconContainer>
            ✓
          </CompleteIconContainer>
        </CompleteButton>
      </ButtonGroup>
    </TaskContainer>
  );
};

export default TaskItem;
