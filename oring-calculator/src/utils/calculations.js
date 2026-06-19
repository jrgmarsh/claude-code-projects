import {
  BS1806_RADIAL_GROOVE, BS1806_FACE_GROOVE, BS1806_SURFACE_FINISH,
} from '../data/bs1806';
import {
  BS4518_RADIAL_GROOVE, BS4518_FACE_GROOVE, BS4518_SURFACE_FINISH,
} from '../data/bs4518';

const round3 = (n) => Math.round(n * 1000) / 1000;

export function calculate(inputs) {
  const { standard, crossSection, boreDiameter, boreTolerance, sealType, motion, pressure, location } = inputs;

  const isBS1806 = standard === 'BS1806';
  const radialGrooves = isBS1806 ? BS1806_RADIAL_GROOVE : BS4518_RADIAL_GROOVE;
  const faceGrooves   = isBS1806 ? BS1806_FACE_GROOVE   : BS4518_FACE_GROOVE;
  const finishData    = isBS1806 ? BS1806_SURFACE_FINISH : BS4518_SURFACE_FINISH;

  const cs = crossSection;
  const isFace = sealType === 'face';
  const isDynamic = motion === 'dynamic';

  const grooveTable = isFace
    ? faceGrooves[cs.id]?.static
    : radialGrooves[cs.id]?.[isDynamic ? 'dynamic' : 'static'];

  if (!grooveTable) return null;

  const oringID = boreDiameter.nominal;
  const oringIDTolPlus = boreDiameter.tol;
  const oringIDTolMinus = boreDiameter.tol;
  const csNom = cs.nominal;
  const csTol = cs.tolerance;

  // O-ring outer diameter = ID + 2 × CS
  const oringOD = round3(oringID + 2 * csNom);
  const oringODTolPlus = round3(oringIDTolPlus + 2 * csTol);
  const oringODTolMinus = round3(oringIDTolMinus + 2 * csTol);

  let result = {
    oring: {
      id:       { nom: oringID,   plus: oringIDTolPlus,  minus: oringIDTolMinus },
      cs:       { nom: csNom,     plus: csTol,            minus: csTol },
      od:       { nom: oringOD,   plus: oringODTolPlus,   minus: oringODTolMinus },
    },
    groove: {
      depthMin: grooveTable.depthMin,
      depthMax: grooveTable.depthMax,
      widthMin: grooveTable.widthMin,
      widthMax: grooveTable.widthMax,
      radiusMax: grooveTable.radiusMax,
    },
    squeeze: {
      min: grooveTable.squeezeMin,
      max: grooveTable.squeezeMax,
    },
    hardware: null,
    finish: null,
    notes: [],
  };

  if (isFace) {
    // Face seal - groove can be in either mating face
    // Groove ID and OD for face seal
    const grooveID = round3(oringID - csNom);
    const grooveOD = round3(oringOD + csNom);
    result.faceGroove = {
      idMin: round3(grooveID),
      idMax: round3(grooveID + csNom),
      odMin: round3(grooveOD - csNom),
      odMax: round3(grooveOD),
    };

    const finish = finishData.face?.static;
    if (finish) {
      result.finish = {
        sealFace:    { value: finish.sealFace,    label: 'Seal face Ra (μm)' },
        grooveWalls: { value: finish.grooveWalls, label: 'Groove walls Ra (μm)' },
        grooveFloor: { value: finish.grooveFloor, label: 'Groove floor Ra (μm)' },
      };
    }

    if (pressure === 'external') {
      result.notes.push('External pressure: O-ring will seat against inner groove wall.');
    } else {
      result.notes.push('Internal pressure: O-ring will seat against outer groove wall.');
    }
  } else {
    // Radial seal
    const finish = finishData.radial?.[isDynamic ? 'dynamic' : 'static'];
    if (finish) {
      result.finish = {
        bore:        { value: finish.bore,        label: isDynamic ? 'Sliding bore/shaft Ra (μm)' : 'Bore Ra (μm)' },
        grooveWalls: { value: finish.grooveWalls, label: 'Groove walls Ra (μm)' },
        grooveFloor: { value: finish.grooveFloor, label: 'Groove floor Ra (μm)' },
      };
    }

    if (location === 'shaft') {
      // Groove on shaft - seals against bore
      // Bore = hardware bore (housing)
      // Shaft groove OD = housing bore - 2 × groove depth
      const boreNom = round3(oringOD - 2 * grooveTable.depthMin); // approximate shaft OD
      result.hardware = {
        label: 'Housing bore (H8 recommended)',
        // Bore should match O-ring OD within tolerance
        nomMin: round3(oringOD),
        nomMax: round3(oringOD + 0.08),
        shaftGroove: {
          // Groove OD on shaft: bore minus 2 × groove depth
          odMin: round3(oringOD - 2 * grooveTable.depthMax),
          odMax: round3(oringOD - 2 * grooveTable.depthMin),
        },
        shaftBody: {
          label: 'Shaft body diameter (h8 recommended)',
          dMin: round3(oringID - 2 * 0.05),
          dMax: round3(oringID - 0.10),
        },
      };

      if (pressure === 'internal') {
        result.notes.push('Internal pressure: O-ring pressurised outward — ensure groove OD is concentric with bore.');
      } else {
        result.notes.push('External pressure: O-ring pressurised inward — groove provides support on OD side.');
      }
    } else {
      // Groove in bore - seals against shaft
      // Shaft = hardware shaft (rod/piston rod)
      result.hardware = {
        label: 'Shaft / rod diameter (h8 recommended)',
        nomMin: round3(oringID - 0.08),
        nomMax: round3(oringID),
        boreGroove: {
          // Groove ID in bore: shaft + 2 × groove depth
          idMin: round3(oringID + 2 * grooveTable.depthMin),
          idMax: round3(oringID + 2 * grooveTable.depthMax),
        },
        boreBody: {
          label: 'Housing bore diameter (H8 recommended)',
          dMin: round3(oringOD + 0.10),
          dMax: round3(oringOD + 2 * 0.05),
        },
      };

      if (pressure === 'internal') {
        result.notes.push('Internal pressure: O-ring pressurised outward into groove — groove in bore provides support.');
      } else {
        result.notes.push('External pressure: O-ring pressurised inward against shaft.');
      }
    }

    if (isDynamic) {
      result.notes.push('Dynamic (reciprocating): ensure bore/shaft surface finish ≤ 0.4 μm Ra. Consider PTFE backup rings for pressures > 7 MPa.');
    }
  }

  return result;
}
