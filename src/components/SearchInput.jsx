export const SearchInput = ({ search, setSearch }) => {
  return (
    <input
      placeholder="Search a Task "
      value={search}
      onChange={(event) => setSearch(event.target.value)}
    />
  );
};
