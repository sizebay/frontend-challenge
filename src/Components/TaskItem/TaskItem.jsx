// TaskItem.jsx
import React, { useState } from 'react';
import { Tooltip, TaskContainer, Button, Checkbox } from './styles';

const TaskItem = ({ task, onComplete, onDelete }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const handleClick = () => {
    setShowTooltip(!showTooltip);
    setIsActive(!isActive);
  };

  return (
    <TaskContainer onClick={handleClick}>
      {showTooltip && <Tooltip>Edit Task</Tooltip>}
      <Checkbox type="checkbox" checked={task.completed} onChange={onComplete} />
      <span
        style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
      >
        {task.text}
      </span>
      <div>
        <Button onClick={onDelete} style={{ backgroundColor: 'red' }}>
          -
        </Button>
        <Button onClick={onComplete} style={{ backgroundColor: 'green' }}>
          +
        </Button>
      </div>
    </TaskContainer>
  );
};

export default TaskItem;
