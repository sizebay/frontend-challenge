import React from 'react';
import { SearchContainer, SearchInput, SearchIcon } from './styles';
import { FaSearch, FaTimes } from 'react-icons/fa';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <SearchContainer>
      <SearchInput
        type="text"
        placeholder="Search Items"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <SearchIcon onClick={searchTerm ? handleClearSearch : undefined}>
        {searchTerm ? <FaTimes /> : <FaSearch />}
      </SearchIcon>
    </SearchContainer>
  );
};

export default SearchBar;
