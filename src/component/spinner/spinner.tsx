import './spinner.css';

function Spinner(): JSX.Element {
  return (
    <div className="spinner" role="status">
      <div className="spinner__circle" />
      <p className="spinner__text">Loading offers&hellip;</p>
    </div>
  );
}

export default Spinner;
