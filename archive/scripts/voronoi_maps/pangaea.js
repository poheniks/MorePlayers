import { WrapType } from '../kd-tree.js';
import { GeneratorType } from '../voronoi_generators/map-generator.js';
import { VoronoiMap } from './map-common.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/voronoi.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/rbtree.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/vertex.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/edge.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/cell.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/diagram.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/halfedge.js';
import '../../../core/scripts/MathHelpers.js';
import '../random-pcg-32.js';
import '../voronoi-builder.js';
import '../voronoi-hex.js';
import '../heap.js';
import '../voronoi_generators/continent-generator.js';
import '../quadtree.js';
import '../voronoi_rules/near-other-region.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/site.js';
import '../voronoi_rules/rules-base.js';
import '../voronoi-region.js';
import '../voronoi_rules/avoid-edge.js';
import '../voronoi_rules/avoid-other-regions.js';
import '../voronoi_rules/cell-area.js';
import '../voronoi_rules/near-map-center.js';
import '../voronoi_rules/near-neighbor.js';
import '../voronoi_rules/near-plate-boundary.js';
import '../voronoi_rules/near-region-seed.js';
import '../voronoi_rules/neighbors-in-region.js';
import '../voronoi_rules/prefer-latitude.js';

const pangaeaSettings = {
  "generatorKey": 0,
  "mapConfig": {},
  "generatorConfig": {
    "plate": {
      "plateRotationMultiple": 5
    },
    "landmass": [
      {
        "size": 44,
        "spawnCenterDistance": 0.25,
        "coastalIslands": 20,
        "coastalIslandsSize": 3
      }
    ],
    "island": {
      "factor": 0.35000000000000003,
      "minSize": 0.2,
      "maxSize": 2.25,
      "totalSize": 6,
      "poleDistance": 4,
      "meridianDistance": 1,
      "islandDistance": 4
    },
    "mountain": {
      "percent": 12,
      "randomize": 50
    }
  },
  "rulesConfig": {
    "Plates": {
      "Cell Area.weight": 0.15,
      "Cell Area.isActive": true,
      "Near Neighbor.weight": 0.8,
      "Near Neighbor.isActive": true,
      "Near Neighbor.scaleFactor": 0.5,
      "Near Region Seed.weight": 0.02,
      "Near Region Seed.isActive": true,
      "Neighbors In Region.weight": 0.6,
      "Neighbors In Region.isActive": true,
      "Neighbors In Region.preferredNeighborCount": 6,
      "Neighbors In Region.deviation": 3
    },
    "Landmasses": {
      "Avoid Edge.weight": 1,
      "Avoid Edge.isActive": true,
      "Avoid Edge.poleDistanceFalloff": 5,
      "Avoid Edge.poleFalloffCurve": 0.2,
      "Avoid Edge.polePerturbationScale": 4,
      "Avoid Edge.polePerturbationWavelength": 5,
      "Avoid Edge.meridianDistanceFalloff": 6,
      "Avoid Edge.meridianFalloffCurve": 0.3,
      "Avoid Edge.avoidCorners": 18,
      "Cell Area.weight": 0.1,
      "Cell Area.isActive": true,
      "Cell Area.min": 0.5,
      "Cell Area.max": 4,
      "Near Neighbor.weight": 0.5,
      "Near Neighbor.isActive": true,
      "Near Neighbor.scaleFactor": 2,
      "Near Neighbor.min": 0.5,
      "Near Neighbor.max": 4,
      "Near Region Seed.weight": 0.04,
      "Near Region Seed.isActive": false,
      "Near Region Seed.scaleFactor": 8,
      "Neighbors In Region.weight": 0.25,
      "Neighbors In Region.isActive": true,
      "Neighbors In Region.preferredNeighborCount": 3.5,
      "Neighbors In Region.deviation": 2,
      "Near Map Center.weight": 0.1,
      "Near Map Center.isActive": false,
      "Avoid Other Regions.weight": 1,
      "Avoid Other Regions.isActive": false,
      "Avoid Other Regions.distanceFalloff": 8,
      "Avoid Other Regions.falloffCurve": 0.2,
      "Avoid Other Regions.regionType": 2,
      "Near Plate Boundary.weight": 1,
      "Near Plate Boundary.isActive": true,
      "Near Plate Boundary.scaleFactor": 1,
      "Near Plate Boundary.directionInfluence": 0.6000000000000001,
      "Prefer Latitude.weight": 0.75,
      "Prefer Latitude.isActive": true,
      "Prefer Latitude.overlap": 4,
      "Prefer Latitude.latitudes": [
        {
          "latitude": 25,
          "weight": 20
        },
        {
          "latitude": 45,
          "weight": 20
        },
        {
          "latitude": 70,
          "weight": 20
        }
      ],
      "Near Other Region.weight": 0.5,
      "Near Other Region.isActive": false
    },
    "Coastal Islands": {
      "Avoid Edge.weight": 1,
      "Avoid Edge.isActive": true,
      "Avoid Edge.poleDistanceFalloff": 2,
      "Avoid Edge.poleFalloffCurve": 0.2,
      "Avoid Edge.polePerturbationScale": 3,
      "Avoid Edge.polePerturbationWavelength": 2,
      "Avoid Edge.meridianDistanceFalloff": 3,
      "Avoid Edge.meridianFalloffCurve": 0.5,
      "Avoid Edge.avoidCorners": 12,
      "Near Neighbor.weight": 0.5,
      "Near Neighbor.isActive": true,
      "Avoid Other Landmass.weight": 1,
      "Avoid Other Landmass.isActive": true,
      "Avoid Other Landmass.distanceFalloff": 2,
      "Avoid Other Landmass.regionType": 2,
      "Avoid Other Landmass.regionId": 1,
      "Avoid Other Landmass.regionIdIsWhitelist": true,
      "Avoid Own Landmass.weight": 0.63,
      "Avoid Own Landmass.isActive": true,
      "Avoid Own Landmass.minDistance": 0.9,
      "Avoid Own Landmass.distanceFalloff": 3,
      "Avoid Own Landmass.falloffCurve": 0.7,
      "Avoid Own Landmass.regionType": 2,
      "Avoid Own Landmass.regionId": 1,
      "Avoid Islands.weight": 1,
      "Avoid Islands.isActive": true,
      "Avoid Islands.distanceFalloff": 2,
      "Avoid Islands.regionType": 3,
      "Near Plate Boundary.weight": 0.5,
      "Near Plate Boundary.isActive": true,
      "Near Plate Boundary.scaleFactor": 3,
      "Near Plate Boundary.directionInfluence": 0.8,
      "Near Region Seed.weight": 0.3,
      "Near Region Seed.isActive": true,
      "Near Region Seed.scaleFactor": 15,
      "Near Region Seed.invert": 1
    },
    "Islands": {
      "Avoid Edge.weight": 1,
      "Avoid Edge.isActive": true,
      "Avoid Edge.poleDistance": 4,
      "Avoid Edge.poleDistanceFalloff": 1,
      "Avoid Edge.poleFalloffCurve": 0.5,
      "Avoid Edge.meridianDistance": 1,
      "Avoid Edge.meridianDistanceFalloff": 6,
      "Avoid Edge.meridianFalloffCurve": 0.3,
      "Avoid Edge.avoidCorners": 12,
      "Cell Area.weight": 0.15,
      "Cell Area.isActive": true,
      "Near Neighbor.weight": 0.9,
      "Near Neighbor.isActive": true,
      "Near Neighbor.scaleFactor": 2,
      "Near Region Seed.weight": 0.03,
      "Near Region Seed.isActive": true,
      "Neighbors In Region.weight": 0.6,
      "Neighbors In Region.isActive": true,
      "Neighbors In Region.preferredNeighborCount": 2,
      "Neighbors In Region.deviation": 0.5,
      "Near Map Center.weight": 0.04,
      "Near Map Center.isActive": true,
      "Avoid Other Regions.weight": 1,
      "Avoid Other Regions.isActive": true,
      "Avoid Other Regions.falloffCurve": 0.15,
      "Avoid Other Regions.regionType": 2,
      "Near Plate Boundary.weight": 1,
      "Near Plate Boundary.isActive": true,
      "Near Plate Boundary.scaleFactor": 2,
      "Near Plate Boundary.directionInfluence": 1
    },
    "Mountains": {
      "Cell Area.weight": 0.3,
      "Cell Area.isActive": true,
      "Cell Area.invert": true,
      "Near Neighbor.weight": 0.25,
      "Near Neighbor.isActive": false,
      "Neighbors In Region.weight": 0.6,
      "Neighbors In Region.isActive": true,
      "Neighbors In Region.preferredNeighborCount": 6,
      "Neighbors In Region.deviation": 4,
      "Near Plate Boundary.weight": 0.75,
      "Near Plate Boundary.isActive": true,
      "Near Plate Boundary.scaleFactor": 1,
      "Near Plate Boundary.directionInfluence": 0.4
    },
    "Volcanoes": {
      "Cell Area.weight": 0.3,
      "Cell Area.isActive": true,
      "Cell Area.invert": true,
      "Neighbors In Region.weight": 0.9,
      "Neighbors In Region.isActive": true,
      "Neighbors In Region.preferredNeighborCount": 0
    },
    "Elevation": {
      "Near Plate Boundary.weight": 0.75,
      "Near Plate Boundary.isActive": true,
      "Near Plate Boundary.scaleFactor": 1,
      "Near Plate Boundary.directionInfluence": 0.4,
      "Cell Area.weight": 0.3,
      "Cell Area.isActive": true,
      "Cell Area.invert": true,
      "Near Neighbor.weight": 0.25,
      "Near Neighbor.isActive": false,
      "Avoid Other Regions.weight": 1,
      "Avoid Other Regions.isActive": true,
      "Avoid Other Regions.minDistance": 0,
      "Avoid Other Regions.distanceFalloff": 10,
      "Avoid Other Regions.falloffCurve": 0.15,
      "Avoid Other Regions.regionType": 2,
      "Avoid Other Regions.regionId": 0
    }
  },
  "variantSettings": {}
};

class VoronoiPangaea extends VoronoiMap {
  m_schema = {
    voronoiCellCountMultiple: {
      label: "Cell Count Multiple",
      description: "The number of voronoi cells to use relative to hexes.",
      default: 1,
      min: 0.5,
      max: 4,
      step: 0.1
    },
    voronoiRelaxationSteps: {
      label: "Cell Relaxation Steps",
      description: "The number times to relax the voronoi diagram from its original random positions.",
      default: 3,
      min: 0,
      max: 10,
      step: 1
    },
    wrapX: {
      label: "Wrap Meridian",
      description: "Wrap the map around the meridian.",
      default: 0,
      min: 0,
      max: 1,
      step: 1
    }
  };
  m_settings;
  constructor() {
    super();
    this.m_settings = this.createDefaultSettings();
  }
  static getName() {
    return "Pangaea";
  }
  init(mapSize) {
    this.initInternal(
      mapSize,
      GeneratorType.Continent,
      pangaeaSettings,
      this.m_settings.voronoiCellCountMultiple,
      this.m_settings.voronoiRelaxationSteps,
      this.m_settings.wrapX == 1 ? WrapType.WrapX : WrapType.None
    );
  }
  getSettings() {
    return this.getTypedSettings();
  }
  getTypedSettings() {
    return this.m_settings;
  }
  getSettingsConfig() {
    return this.m_schema;
  }
  getFilename() {
    return "pangaea.mapconfig.js";
  }
}

export { VoronoiPangaea };
//# sourceMappingURL=pangaea.js.map
