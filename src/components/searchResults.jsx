export default function SearchResults(data) {
  return (
    <div className="results-pane">
      {data && Boolean(data.length) && (
        <ul id="list">
          {data.map((n) => (
            <li>
              {n.firstName} {n.lastName}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
