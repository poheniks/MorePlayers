import { VoronoiBuilder } from '../voronoi-builder.js';
import { WrapType, VoronoiUtils } from '../kd-tree.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/diagram.js';
import '../voronoi-hex.js';
import '../../../core/scripts/MathHelpers.js';
import '../heap.js';
import '../voronoi_generators/continent-generator.js';
import '../quadtree.js';
import '../voronoi_rules/near-other-region.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/site.js';
import '../voronoi_rules/rules-base.js';
import '../random-pcg-32.js';
import '../voronoi-region.js';
import '../voronoi_generators/map-generator.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/voronoi.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/rbtree.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/vertex.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/edge.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/cell.js';
import '../../../core/scripts/external/TypeScript-Voronoi-master/src/halfedge.js';
import '../voronoi_rules/avoid-edge.js';
import '../voronoi_rules/avoid-other-regions.js';
import '../voronoi_rules/cell-area.js';
import '../voronoi_rules/near-map-center.js';
import '../voronoi_rules/near-neighbor.js';
import '../voronoi_rules/near-plate-boundary.js';
import '../voronoi_rules/near-region-seed.js';
import '../voronoi_rules/neighbors-in-region.js';
import '../voronoi_rules/prefer-latitude.js';

class VoronoiMap {
  m_builder = new VoronoiBuilder();
  m_initialized = false;
  m_variants = {};
  getHexTiles() {
    return this.m_builder.getHexTiles();
  }
  getGenerator() {
    return this.m_builder.getGenerator();
  }
  createMajorPlayerAreas(valueFunction) {
    this.m_builder.createMajorPlayerAreas(valueFunction);
  }
  simulate() {
    this.m_builder.getGenerator().logSettings();
    this.m_builder.simulate();
  }
  initInternal(mapSize, generatorType, defaultGeneratorSettings, cellCountMultiple, relaxationSteps, wrap = WrapType.None) {
    this.m_builder.init(mapSize, generatorType, cellCountMultiple, relaxationSteps, wrap);
    if (defaultGeneratorSettings && !this.m_initialized) {
      VoronoiUtils.loadSettingsFromJson(defaultGeneratorSettings, this);
    }
    this.m_initialized = true;
  }
  createDefaultSettings() {
    const settings = {};
    for (const [key, value] of Object.entries(this.getSettingsConfig())) {
      settings[key] = value.default;
    }
    return settings;
  }
  getVariants() {
    return this.m_variants;
  }
  setVariants(variants) {
    this.m_variants = variants;
  }
  createVariant(name) {
    this.m_variants[name] = { selected: void 0, settings: {} };
  }
  deleteVariant(name) {
    if (name in this.m_variants) {
      delete this.m_variants[name];
    }
  }
  createVariantKey(variantName, key) {
    if (variantName in this.m_variants) {
      this.m_variants[variantName].settings[key] = { generatorSettings: {}, mapSettings: {} };
    }
  }
  deleteVariantKey(variantName, key) {
    if (variantName in this.m_variants && key in this.m_variants[variantName].settings) {
      delete this.m_variants[variantName].settings[key];
    }
  }
  setSelectedVariantKey(variantName, key) {
    if (variantName in this.m_variants && (!key || key in this.m_variants[variantName].settings)) {
      this.m_variants[variantName].selected = key;
    }
  }
  getSelectedVariantKey(variantName) {
    if (variantName in this.m_variants) {
      return this.m_variants[variantName].selected;
    }
    return void 0;
  }
  setVariantGeneratorSetting(name, key, path, value) {
    if (name in this.m_variants && key in this.m_variants[name].settings) {
      this.setVariantSettingInternal(this.m_variants[name].settings[key].generatorSettings, path, value);
    }
  }
  setVariantMapSetting(name, key, path, value) {
    if (name in this.m_variants && key in this.m_variants[name].settings) {
      this.setVariantSettingInternal(this.m_variants[name].settings[key].mapSettings, path, value);
    }
  }
  getName() {
    const ctor = this.constructor;
    return ctor.getName();
  }
  setVariantSettingInternal(record, path, value) {
    const pathKeys = path.split(",");
    for (const pathKey in pathKeys) {
      if (!record) break;
      if (pathKey == pathKeys[pathKeys.length - 1]) {
        record[pathKey] = value;
      } else if (typeof record[pathKey] !== "number") {
        record = record[pathKey];
      } else {
        break;
      }
    }
  }
}

export { VoronoiMap };
//# sourceMappingURL=map-common.js.map
