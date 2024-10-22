import React from 'react';
import { SearchContainer, SearchInput, SearchIcon } from './styles';
import { FaSearch, FaTimes } from 'react-icons/fa'; // Importando os ícones da lupa e do "X"

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  const handleClearSearch = () => {
    setSearchTerm(''); // Limpa o texto da barra de pesquisa
  };

  return (
    <SearchContainer>
      <SearchInput
        type="text"
        placeholder="Search Items"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {/* Exibe o ícone de "X" se houver texto, caso contrário exibe a lupa */}
      <SearchIcon onClick={searchTerm ? handleClearSearch : undefined}>
        {searchTerm ? <FaTimes /> : <FaSearch />}
      </SearchIcon>
    </SearchContainer>
  );
};

export default SearchBar;
