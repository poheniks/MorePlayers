-- Add 2 more custom religion slots to support up to 26 players
-- This increases custom religions from 12 to 14 (total religions from 24 to 26)

-- Add to Types table
INSERT INTO Types (Type, Kind) VALUES ('RELIGION_CUSTOM_13', 'KIND_RELIGION');
INSERT INTO Types (Type, Kind) VALUES ('RELIGION_CUSTOM_14', 'KIND_RELIGION');

-- Add to Religions table
INSERT INTO Religions (ReligionType, Name, IconString, RequiresCustomName, Color)
VALUES ('RELIGION_CUSTOM_13', 'LOC_RELIGION_CUSTOM_NAME', '13', 1, 'COLOR_RELIGION_CUSTOM_1');

INSERT INTO Religions (ReligionType, Name, IconString, RequiresCustomName, Color)
VALUES ('RELIGION_CUSTOM_14', 'LOC_RELIGION_CUSTOM_NAME', '14', 1, 'COLOR_RELIGION_CUSTOM_2');
