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

const TaskItem = ({ task, onComplete, onDelete, onEdit }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  
  const handleClick = (e) => {
    // Evita que o clique nos botões triggers o toggle
    if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') {
      setShowTooltip(!showTooltip);
      setIsActive(!isActive);
    }
  };

  const handleButtonClick = (action, e) => {
    e.stopPropagation();
    action();
  };

  const handleEditStart = (e) => {
    e.stopPropagation();
    setIsEditing(true);
    setShowTooltip(false);
    setIsActive(false);
    setEditText(task.text);
  };

  const handleEditSave = () => {
    if (editText.trim() && editText !== task.text && onEdit) {
      onEdit(task.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEditSave();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditText(task.text);
    }
  };

  return (
    <TaskContainer onClick={handleClick}>
      {showTooltip && (
        <Tooltip onClick={handleEditStart} style={{ cursor: 'pointer' }}>
          Edit task
        </Tooltip>
      )}
      <Checkbox type="checkbox" checked={task.completed} onChange={onComplete} />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEditSave}
          onKeyDown={handleKeyPress}
          autoFocus
          style={{
            flex: 1,
            border: '2px solid #5bc0de',
            borderRadius: '4px',
            padding: '8px',
            fontSize: '14px',
            outline: 'none'
          }}
        />
      ) : (
        <span
          style={{ 
            textDecoration: task.completed ? 'line-through' : 'none',
            flex: 1,
            padding: '8px'
          }}
        >
          {task.text}
        </span>
      )}
      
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
