import * as React from "react";

import Search from "../components/search";

export default function DemoOne() {
  return (
    <div className="wrapper">
      <h2>Blocking the main thread</h2>
      <p>
        This demo features a <code>Search</code> component that filters a list
        of 6000 records on each <code>keyup</code>. This will cause the main
        thread to block while React updates all the rows.
      </p>
      <div className="demo">
        <Search />
      </div>
    </div>
  );
}
