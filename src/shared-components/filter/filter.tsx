import "./filter.css";
import { RootState } from "../../redux/store";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setFilters } from "../../redux/slices/filterSlice";

interface CommonFilterProps {
  onFilterChange: (filters: { genre: string }) => void;
}

const CommonFilter = ({ onFilterChange }: CommonFilterProps) => {
  const dispatch = useDispatch();

  const filters = useSelector((state: RootState) => state.filters);

  return (
    <div className="filter-dropdown-box">
      <div className="filter-row">
        <label>Genre</label>
        <select
          value={filters.genre}
          onChange={(e) =>
            dispatch(setFilters({ ...filters, genre: e.target.value }))
          }
        >
          <option value="">All</option>
          <option value="28">Action</option>
          <option value="18">Drama</option>
          <option value="35">Comedy</option>
          <option value="27">Horror</option>
        </select>
      </div>
    </div>
  );
};

export default CommonFilter;
