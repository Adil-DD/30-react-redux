import { useDispatch, useSelector } from "react-redux";
import {
  setTitleFilter,
  setAuthorFilter,
  setOnlyFavoriteFilter,
  resetFilters,
  selectTitleFilter,
  selectAuthorFilter,
  selectOnlyFavorite,
} from "../../redux/slices/filterSlice";
import "./Filter.css";

const Filter = () => {
  const dispath = useDispatch();
  const titleFilter = useSelector(selectTitleFilter);
  const authorFilter = useSelector(selectAuthorFilter)
  const onlyFavoriteFilter = useSelector(selectOnlyFavorite)

  const handleTitleFilterChange = (e) => {
    dispath(setTitleFilter(e.target.value));
  };

  const handleAuthorFilterChange = (e) => {
    dispath(setAuthorFilter(e.target.value))
  };

  const handleOnlyFavoriteFilterChange = (e) => {
    dispath(setOnlyFavoriteFilter())
  };

  const heandleResetFilters = () => {
    dispath(resetFilters());
  };

  return (
    <div className="app-block filter">
      <div className="filter-row">
        <div className="filter-group">
          <input
            type="text"
            value={titleFilter}
            placeholder="Filter by title..."
            onChange={handleTitleFilterChange}
          />
        </div>
        <div className="filter-group">
          <input
            type="text"
            value={authorFilter}
            placeholder="Filter by author..."
            onChange={handleAuthorFilterChange}
          />
        </div>
        <div className="filter-group">
          <label>
            <input type="checkbox" checked={onlyFavoriteFilter} onChange={handleOnlyFavoriteFilterChange} />
            Only Favorite
          </label>
        </div>
        <button type="button" onClick={heandleResetFilters}>Reset Fil</button>
      </div>
    </div>
  );
};

export default Filter;
