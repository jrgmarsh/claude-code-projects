function Row({ label, value, sub }) {
  return (
    <tr className="border-b border-gray-100 last:border-0">
      <td className="py-2 pr-4 text-sm text-gray-600 font-medium whitespace-nowrap">{label}</td>
      <td className="py-2 text-sm text-gray-900 font-mono">{value}</td>
      {sub && <td className="py-2 pl-3 text-xs text-gray-400">{sub}</td>}
    </tr>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wide text-blue-700 mb-2 mt-4">{title}</h3>
      <table className="w-full">
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function dim(nom, plus, minus) {
  return `${nom.toFixed(3)}  +${plus.toFixed(3)} / -${minus.toFixed(3)}`;
}

function range(min, max, unit = 'mm') {
  return `${min.toFixed(3)} – ${max.toFixed(3)} ${unit}`;
}

export default function Results({ result, inputs }) {
  if (!result) return null;

  const { oring, groove, squeeze, hardware, finish, notes, faceGroove } = result;
  const isFace = inputs.sealType === 'face';

  return (
    <div className="space-y-2">
      <Section title="O-ring dimensions">
        <Row label="Inside diameter (ID)"  value={dim(oring.id.nom, oring.id.plus, oring.id.minus)} sub="mm" />
        <Row label="Cross section (CS)"    value={dim(oring.cs.nom, oring.cs.plus, oring.cs.minus)} sub="mm" />
        <Row label="Outside diameter (OD)" value={dim(oring.od.nom, oring.od.plus, oring.od.minus)} sub="mm" />
      </Section>

      <Section title="Groove dimensions">
        <Row label="Groove depth"   value={range(groove.depthMin, groove.depthMax)} />
        <Row label="Groove width"   value={range(groove.widthMin, groove.widthMax)} />
        <Row label="Corner radius"  value={`max ${groove.radiusMax.toFixed(2)} mm`} />
        <Row label="Squeeze"        value={`${squeeze.min} – ${squeeze.max} %`} />
      </Section>

      {isFace && faceGroove && (
        <Section title="Face groove bore limits">
          <Row label="Groove ID min" value={`${faceGroove.idMin.toFixed(3)} mm`} />
          <Row label="Groove ID max" value={`${faceGroove.idMax.toFixed(3)} mm`} />
          <Row label="Groove OD min" value={`${faceGroove.odMin.toFixed(3)} mm`} />
          <Row label="Groove OD max" value={`${faceGroove.odMax.toFixed(3)} mm`} />
        </Section>
      )}

      {hardware && (
        <Section title={inputs.location === 'shaft' ? 'Hardware – radial on shaft' : 'Hardware – radial in bore'}>
          {hardware.nomMin !== undefined && (
            <>
              <Row label={hardware.label} value={range(hardware.nomMin, hardware.nomMax)} />
            </>
          )}
          {hardware.shaftGroove && (
            <Row label="Shaft groove OD" value={range(hardware.shaftGroove.odMin, hardware.shaftGroove.odMax)} />
          )}
          {hardware.shaftBody && (
            <Row label={hardware.shaftBody.label} value={range(hardware.shaftBody.dMin, hardware.shaftBody.dMax)} />
          )}
          {hardware.boreGroove && (
            <Row label="Bore groove ID" value={range(hardware.boreGroove.idMin, hardware.boreGroove.idMax)} />
          )}
          {hardware.boreBody && (
            <Row label={hardware.boreBody.label} value={range(hardware.boreBody.dMin, hardware.boreBody.dMax)} />
          )}
        </Section>
      )}

      {finish && (
        <Section title="Surface finish (Ra)">
          {Object.values(finish).map((f) => (
            <Row key={f.label} label={f.label} value={`${f.value} μm max`} />
          ))}
        </Section>
      )}

      {notes.length > 0 && (
        <div className="mt-4 space-y-1">
          {notes.map((n, i) => (
            <p key={i} className="text-xs text-amber-700 bg-amber-50 rounded px-3 py-2">{n}</p>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-400 mt-4 pt-2 border-t border-gray-100">
        Data: Parker O-ring Handbook ORD 5700. Verify all dimensions against your application standard.
      </p>
    </div>
  );
}
