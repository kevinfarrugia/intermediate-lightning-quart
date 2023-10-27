import * as React from "react";

import Search from "../components/search";

export default function DemoOne() {
  const [initial, setInitial] = React.useState([]);

  React.useEffect(() => {
    // fetch and store the data in memory
    const initial = fetch(
      "https://cdn.glitch.global/4e458c4e-d71c-4d34-abec-2df68f83a5d9/data.json?v=1698334284289",
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      }
    )
      .then((response) => response.json())
      .then((data) => setInitial(data));
  }, []);

  return (
    <div className="wrapper">
      <h2>Blocking the main thread</h2>
      <p>
        This demo features a <code>Search</code> component that filters a list
        of 6000 records on each <code>keyup</code>. This will cause the main
        thread to block while React updates all the rows.
      </p>
      <div className="demo">
        <Search data={initial} />
      </div>
    </div>
  );
}
