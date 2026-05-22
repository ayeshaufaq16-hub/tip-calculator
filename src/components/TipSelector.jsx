const presets = [10, 15, 20];

function TipSelector({
  selectedTip,
  setSelectedTip,
  customTip,
  setCustomTip,
}) {
  return (
    <div className="field">
      <label>Tip Percentage</label>

      <div className="tip-grid">
        {presets.map((tip) => (
          <button
            key={tip}
            className={selectedTip === tip ? "active-tip" : ""}
            onClick={() => {
              setSelectedTip(tip);
              setCustomTip("");
            }}
          >
            {tip}%
          </button>
        ))}

        <input
          type="text"
          placeholder="Custom %"
          value={customTip}
          inputMode="decimal"
          onChange={(e) => {
            const value = e.target.value.replace(/[^\d.]/g, "");
            setCustomTip(value);

            if (value !== "") {
              setSelectedTip(Number(value));
            }
          }}
        />
      </div>
    </div>
  );
}

export default TipSelector;