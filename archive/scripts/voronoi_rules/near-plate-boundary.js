import { kdTree, PlateBoundaryPosGetter, VoronoiUtils } from '../kd-tree.js';
import { Rule } from './rules-base.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/voronoi.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/rbtree.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/vertex.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/edge.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/cell.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/diagram.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/halfedge.js';
import '../../../core/scripts/MathHelpers.js';
import '../random-pcg-32.js';

const ruleSpecs = {
  scaleFactor: {
    label: "Scale Factor",
    description: "The distance from a plate boundary that represents a score of 0.5. Any cell nearer to a plate boundary will score between 0.5 and 1.0, and any cell farther away will score between 0.0 and 0.5",
    default: 4,
    min: 0,
    max: 10,
    step: 0.1
  },
  directionInfluence: {
    label: "Plate Direction Influence",
    description: "How much the direction of plate movement relative to the neighboring plate influences the score.",
    default: 0.5,
    min: 0,
    max: 1,
    step: 0.05
  }
};
class RuleNearPlateBoundary extends Rule {
  parameterSpecs = ruleSpecs;
  configValues = super.createDefaultsFromSpecs(ruleSpecs);
  name = RuleNearPlateBoundary.getName();
  description = "Scores cells based on the distance from their site to the nearest plate boundary.";
  // This must be provided before the rule can run.
  m_plateBoundaries = new kdTree(PlateBoundaryPosGetter);
  static getName() {
    return "Near Plate Boundary";
  }
  score(regionCell, _ctx) {
    const cellPos = { x: regionCell.cell.site.x, y: regionCell.cell.site.y };
    const boundaries = this.m_plateBoundaries.searchMultiple(cellPos, 4);
    const distances = boundaries.map((value) => Math.sqrt(value.distSq));
    const scaled = distances.map((v) => -2 * v);
    const max = Math.max(...scaled);
    let sum = 0;
    const exps = scaled.map((v) => {
      const e = Math.exp(v - max);
      sum += e;
      return e;
    });
    const inv = 1 / sum;
    const weights = exps.map((e) => e * inv);
    const weightedDistance = distances.reduce((acc, v, i) => acc + v * weights[i]);
    const weightedSubduction = boundaries.reduce((acc, v, i) => acc + v.data.plateSubduction * weights[i], 0);
    const dirInfluenceOffset = this.configValues.directionInfluence * 0.5;
    const distanceScore = dirInfluenceOffset + (1 - dirInfluenceOffset) * (1 - weightedDistance / (weightedDistance + this.configValues.scaleFactor));
    const plateMovementScore = distanceScore * (0.5 + weightedSubduction * 0.5);
    return VoronoiUtils.lerp(distanceScore, plateMovementScore, this.configValues.directionInfluence);
  }
}

export { RuleNearPlateBoundary };
//# sourceMappingURL=near-plate-boundary.js.map
