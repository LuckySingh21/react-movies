
// import search from '../assets/images/search.svg';

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className='text-white search'>
      <div>
        <img src='/images/search.svg' alt="search" />
        <input 
          type="text" 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          placeholder="Search for a movie..."
        />
        </div>
    </div>
  )
}

export default Search
