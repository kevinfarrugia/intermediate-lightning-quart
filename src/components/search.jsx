import {useState} from "react";

import SearchResults from "./searchResults";

export default function Search(props) {
  const [searchTerm, setSearchTerm] = useState();
  
  return (
    <>
      <div className="input-pane">
        <input
          id="search"
          type="text"
          placeholder="Search..."
          autoComplete="off"
          onKeyUp={(n) => {
            console.log(n.target.value);
          }}
        />
      </div>
      <SearchResults searchTerm={searchTerm} />
    </>
  );
}
