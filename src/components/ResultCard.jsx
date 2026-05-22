function ResultCard({ label, value }) {
  return (
    <div className="result-card">
      <span>{label}</span>
      <h2>{value}</h2>
    </div>
  );
}

export default ResultCard;