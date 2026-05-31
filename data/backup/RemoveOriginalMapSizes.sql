-- Scapeh's Unlocked Player Limits - Remove Original Map Sizes
-- Removes original map sizes so only SMS versions are available

-- Remove original map sizes from StandardMapSizes domain (shell scope)
DELETE FROM MapSizes WHERE Domain = 'StandardMapSizes' AND MapSizeType IN (
    'MAPSIZE_TINY',
    'MAPSIZE_SMALL',
    'MAPSIZE_STANDARD',
    'MAPSIZE_LARGE',
    'MAPSIZE_HUGE'
);

-- Remove original map sizes from DistantLandsMapSizes domain (shell scope)
DELETE FROM MapSizes WHERE Domain = 'DistantLandsMapSizes' AND MapSizeType IN (
    'MAPSIZE_TINY',
    'MAPSIZE_SMALL',
    'MAPSIZE_STANDARD',
    'MAPSIZE_LARGE',
    'MAPSIZE_HUGE'
);

-- NOTE: The Maps table in shell scope uses 'File' as the key (for map scripts),
-- NOT MapSizeType. The gameplay-scope Maps table (with MapSizeType) is handled
-- separately in GameplayMaps.sql which runs in the 'game' scope.