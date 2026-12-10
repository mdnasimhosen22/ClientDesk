import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import useDebounce from '../../hooks/useDebounce';

export default function SearchBar({ value, onChange, placeholder = 'Search…' }) {
  const [text, setText] = useState(value || '');
  const debounced = useDebounce(text, 200);

  useEffect(() => {
    onChange(debounced);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <div className="searchbar">
      <Search size={16} />
      <input
        className="input"
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </div>
  );
}
