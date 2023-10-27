import * as React from "react";

import SearchResults from "./searchResults";

export default function Search({ data }) {
  const [searchTerm, setSearchTerm] = React.useState();

  return (
    <>
      <div className="input-pane">
        <input
          id="search"
          type="text"
          placeholder="Search..."
          autoComplete="off"
          onKeyUp={(n) => {
            setSearchTerm(n.target.value.toLowerCase());
          }}
        />
      </div>
      <SearchResults searchTerm={searchTerm} data={data} />
    </>
  );
}
