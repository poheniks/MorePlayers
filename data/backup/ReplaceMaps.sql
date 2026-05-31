-- Replace base game map scripts with mod versions to support Giant map size
-- The mod's map scripts use the patched kd-tree.js with Giant dimensions

UPDATE Maps SET File = '{Scapehs-player-limits}maps/continents-voronoi.js' WHERE File = '{base-standard}maps/continents-voronoi.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/pangaea-voronoi.js' WHERE File = '{base-standard}maps/pangaea-voronoi.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/shattered-seas-voronoi.js' WHERE File = '{base-standard}maps/shattered-seas-voronoi.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/continents-plus.js' WHERE File = '{base-standard}maps/continents-plus.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/continents.js' WHERE File = '{base-standard}maps/continents.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/archipelago.js' WHERE File = '{base-standard}maps/archipelago.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/fractal.js' WHERE File = '{base-standard}maps/fractal.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/shuffle.js' WHERE File = '{base-standard}maps/shuffle.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/terra-incognita.js' WHERE File = '{base-standard}maps/terra-incognita.js';
UPDATE Maps SET File = '{Scapehs-player-limits}maps/pangaea-plus.js' WHERE File = '{base-standard}maps/pangaea-plus.js';
