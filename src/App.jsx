import { useMemo, useState } from "react";
import InputField from "./components/InputField";
import TipSelector from "./components/TipSelector";
import ResultCard from "./components/ResultCard";
import { formatCurrency, roundUp } from "./utils";

function App() {
  const [bill, setBill] = useState("");
  const [people, setPeople] = useState("1");
  const [selectedTip, setSelectedTip] = useState(15);
  const [customTip, setCustomTip] = useState("");

  const errors = {};

  const billNumber = parseFloat(bill);
  const peopleNumber = Number(people);

  // Bill validation
  if (bill && (isNaN(billNumber) || billNumber <= 0)) {
    errors.bill = "Bill must be greater than 0";
  }

  // Tip validation
  if (selectedTip < 0 || selectedTip > 100) {
    errors.tip = "Tip must be between 0 and 100";
  }

  // People validation
  if (
    people &&
    (
      isNaN(peopleNumber) ||
      peopleNumber < 1 ||
      !Number.isInteger(peopleNumber)
    )
  ) {
    errors.people = "People must be a whole number greater than 0";
  }

  const calculations = useMemo(() => {
    if (
      errors.bill ||
      errors.people ||
      errors.tip ||
      !bill
    ) {
      return {
        tipAmount: 0,
        total: 0,
        perPerson: 0,
      };
    }

    const tipAmount = roundUp(
      (billNumber * selectedTip) / 100
    );

    const total = roundUp(billNumber + tipAmount);

    const perPerson = roundUp(total / peopleNumber);

    return {
      tipAmount,
      total,
      perPerson,
    };
  }, [
    bill,
    people,
    selectedTip,
    billNumber,
    peopleNumber,
  ]);

  const handleBillChange = (e) => {
    const value = e.target.value.replace(/[^\d.]/g, "");
    setBill(value);
  };

  const handlePeopleChange = (e) => {
    const value = e.target.value.replace(/[^\d]/g, "");
    setPeople(value);
  };

  const resetAll = () => {
    setBill("");
    setPeople("1");
    setSelectedTip(15);
    setCustomTip("");
  };

  return (
    <div className="container">
      <div className="calculator-card">
        <div className="left-panel">
          <h1>Tip Calculator</h1>

          <InputField
            label="Bill Amount (PKR)"
            value={bill}
            onChange={handleBillChange}
            placeholder="Enter bill amount"
            error={errors.bill}
            inputMode="decimal"
          />

          <TipSelector
            selectedTip={selectedTip}
            setSelectedTip={setSelectedTip}
            customTip={customTip}
            setCustomTip={setCustomTip}
          />

          {errors.tip && (
            <p className="error-text">{errors.tip}</p>
          )}

          <InputField
            label="Number of People"
            value={people}
            onChange={handlePeopleChange}
            placeholder="Enter people count"
            error={errors.people}
            inputMode="numeric"
          />

          <button className="reset-btn" onClick={resetAll}>
            Reset
          </button>
        </div>

        <div className="right-panel">
          <ResultCard
            label="Total Tip"
            value={formatCurrency(calculations.tipAmount)}
          />

          <ResultCard
            label="Grand Total"
            value={formatCurrency(calculations.total)}
          />

          <ResultCard
            label="Per Person"
            value={formatCurrency(calculations.perPerson)}
          />
        </div>
      </div>
    </div>
  );
}

export default App;