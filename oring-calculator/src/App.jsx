import { useState } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import { calculate } from './utils/calculations';
import './index.css';

const DEFAULT_INPUTS = {
  standard: 'BS1806',
  crossSection: null,
  boreDiameter: null,
  sealType: 'radial',
  motion: 'static',
  pressure: 'internal',
  location: 'bore',
};

export default function App() {
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);
  const [result, setResult] = useState(null);
  const [calculated, setCalculated] = useState(false);

  const canCalculate = inputs.crossSection && inputs.boreDiameter;

  const handleCalculate = () => {
    const r = calculate(inputs);
    setResult(r);
    setCalculated(true);
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    setResult(null);
    setCalculated(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ background: '#1d4ed8', color: 'white', padding: '16px 20px' }}>
        <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>O-ring Tolerance Calculator</h1>
        <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#bfdbfe' }}>BS 1806 · BS 4518 · Parker ORD 5700</p>
      </header>

      <main style={{ maxWidth: '560px', margin: '0 auto', padding: '20px 16px' }}>
        <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', padding: '20px', marginBottom: '16px' }}>
          <h2 style={{ margin: '0 0 16px', fontSize: '15px', fontWeight: 600, color: '#111827' }}>Inputs</h2>
          <InputForm inputs={inputs} onChange={setInputs} />

          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <button
              onClick={handleCalculate}
              disabled={!canCalculate}
              style={{
                flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                fontWeight: 600, fontSize: '14px', cursor: canCalculate ? 'pointer' : 'not-allowed',
                background: canCalculate ? '#2563eb' : '#e5e7eb',
                color: canCalculate ? 'white' : '#9ca3af',
              }}
            >
              Calculate
            </button>
            {calculated && (
              <button
                onClick={handleReset}
                style={{
                  padding: '10px 16px', borderRadius: '8px', border: '1px solid #d1d5db',
                  background: 'white', color: '#374151', cursor: 'pointer', fontSize: '14px',
                }}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {calculated && (
          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', padding: '20px' }}>
            <h2 style={{ margin: '0 0 8px', fontSize: '15px', fontWeight: 600, color: '#111827' }}>Results</h2>
            {result ? (
              <Results result={result} inputs={inputs} />
            ) : (
              <p style={{ color: '#dc2626', fontSize: '14px' }}>No data found for this combination.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
