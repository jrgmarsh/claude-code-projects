import { BS1806_CROSS_SECTIONS, BS1806_BORE_SIZES } from '../data/bs1806';
import { BS4518_CROSS_SECTIONS, BS4518_BORE_SIZES } from '../data/bs4518';

export default function InputForm({ inputs, onChange }) {
  const { standard, crossSection, boreDiameter, sealType, motion, pressure, location } = inputs;

  const crossSections = standard === 'BS1806' ? BS1806_CROSS_SECTIONS : BS4518_CROSS_SECTIONS;
  const boreSizes = standard === 'BS1806'
    ? (crossSection ? BS1806_BORE_SIZES[crossSection.id] || [] : [])
    : (crossSection ? BS4518_BORE_SIZES[crossSection.id] || [] : []);

  const handleStandard = (e) => {
    const std = e.target.value;
    onChange({ ...inputs, standard: std, crossSection: null, boreDiameter: null });
  };

  const handleCS = (e) => {
    const id = e.target.value;
    const cs = crossSections.find(c => c.id === id) || null;
    onChange({ ...inputs, crossSection: cs, boreDiameter: null });
  };

  const handleBore = (e) => {
    const [nom, tol] = e.target.value.split('|').map(Number);
    onChange({ ...inputs, boreDiameter: { nominal: nom, tol } });
  };

  const handleSealType = (val) => {
    const newInputs = { ...inputs, sealType: val };
    if (val === 'face') newInputs.motion = 'static';
    onChange(newInputs);
  };

  const select = 'w-full border border-gray-300 rounded-lg px-3 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500';
  const label = 'block text-sm font-medium text-gray-700 mb-1';
  const group = 'space-y-1';

  const RadioGroup = ({ title, options, value, onSelect, disabled }) => (
    <div className={group}>
      <p className={label}>{title}</p>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt.value}
            onClick={() => !disabled && onSelect(opt.value)}
            disabled={disabled}
            className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
              value === opt.value
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
            } ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className={group}>
        <label className={label}>Standard</label>
        <select className={select} value={standard} onChange={handleStandard}>
          <option value="BS1806">BS 1806 (Imperial series)</option>
          <option value="BS4518">BS 4518 (Metric series)</option>
        </select>
      </div>

      <div className={group}>
        <label className={label}>Cross section</label>
        <select className={select} value={crossSection?.id || ''} onChange={handleCS}>
          <option value="">— select —</option>
          {crossSections.map(cs => (
            <option key={cs.id} value={cs.id}>{cs.label}</option>
          ))}
        </select>
      </div>

      <div className={group}>
        <label className={label}>O-ring bore diameter (nominal ID)</label>
        <select
          className={select}
          value={boreDiameter ? `${boreDiameter.nominal}|${boreDiameter.tol}` : ''}
          onChange={handleBore}
          disabled={!crossSection}
        >
          <option value="">— select cross section first —</option>
          {boreSizes.map(b => (
            <option key={b.nominal} value={`${b.nominal}|${b.tol}`}>
              {b.nominal.toFixed(2)} mm  (±{b.tol} mm)
            </option>
          ))}
        </select>
      </div>

      <RadioGroup
        title="Seal type"
        value={sealType}
        onSelect={handleSealType}
        options={[
          { value: 'radial', label: 'Radial' },
          { value: 'face',   label: 'Face / Axial' },
        ]}
      />

      {sealType === 'radial' && (
        <RadioGroup
          title="Groove location"
          value={location}
          onSelect={(v) => onChange({ ...inputs, location: v })}
          options={[
            { value: 'bore',  label: 'In bore (piston)' },
            { value: 'shaft', label: 'On shaft (rod)' },
          ]}
        />
      )}

      <RadioGroup
        title="Application"
        value={motion}
        onSelect={(v) => onChange({ ...inputs, motion: v })}
        disabled={sealType === 'face'}
        options={[
          { value: 'static',  label: 'Static' },
          { value: 'dynamic', label: 'Dynamic (recip.)' },
        ]}
      />

      <RadioGroup
        title="Pressure"
        value={pressure}
        onSelect={(v) => onChange({ ...inputs, pressure: v })}
        options={[
          { value: 'internal', label: 'Internal' },
          { value: 'external', label: 'External' },
        ]}
      />
    </div>
  );
}
