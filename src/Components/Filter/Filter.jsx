import React, { useState } from 'react';
import { FilterButton, FilterContainer } from './styles';
import { FaCheck } from 'react-icons/fa';

const Filter = ({ setFilter }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  const handleFilterChange = (filter) => {
    if (activeFilter === filter) {
      setActiveFilter('all');
      setFilter('all');
    } else {
      setActiveFilter(filter);
      setFilter(filter);
    }
  };

  return (
    <FilterContainer>
      <FilterButton
        onClick={() => handleFilterChange('done')}
        active={activeFilter === 'done'}
      >
        {activeFilter === 'done' && <FaCheck />} Done
      </FilterButton>
      <FilterButton
        onClick={() => handleFilterChange('pending')}
        active={activeFilter === 'pending'}
      >
        {activeFilter === 'pending' && <FaCheck />} Pending
      </FilterButton>
    </FilterContainer>
  );
};

export default Filter;
