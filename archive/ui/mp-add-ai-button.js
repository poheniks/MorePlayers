/**
 * Unlocked Player Limits - Add All AI Button
 * Adds "Add All" button to Single Player: Advanced Options -> Players tab
 */

(function() {
    'use strict';

    if (typeof engine === 'undefined') {
        console.warn('[UPL] Engine not available, waiting...');
        setTimeout(arguments.callee, 100);
        return;
    }

    const MOD_PREFIX = '[UPL]';
    let buttonCheckInterval = null;

    /**
     * Add AI players to all available CLOSED slots
     * @returns {number} Number of AI players added
     */
    function addAllAIPlayers() {
        try {
            const mapConfig = Configuration.getMap();
            if (!mapConfig) {
                console.warn(`${MOD_PREFIX} Could not get map configuration`);
                return 0;
            }

            const maxPlayers = mapConfig.maxMajorPlayers;
            let addedCount = 0;

            for (let playerId = 0; playerId < maxPlayers; playerId++) {
                const playerConfig = Configuration.getPlayer(playerId);
                if (playerConfig && playerConfig.slotStatus === SlotStatus.SS_CLOSED) {
                    const editableConfig = Configuration.editPlayer(playerId);
                    if (editableConfig) {
                        editableConfig.setSlotStatus(SlotStatus.SS_COMPUTER);
                        editableConfig.setAsMajorCiv();
                        addedCount++;
                    }
                }
            }

            if (addedCount > 0) {
                console.log(`${MOD_PREFIX} Added ${addedCount} AI players`);
            }
            return addedCount;
        } catch (e) {
            console.error(`${MOD_PREFIX} Error adding AI players:`, e);
            return 0;
        }
    }

    /**
     * Get current participant count and max players
     */
    function getPlayerCounts() {
        try {
            const mapConfig = Configuration.getMap();
            const gameConfig = Configuration.getGame();

            if (!mapConfig || !gameConfig) {
                return { current: 0, max: 0 };
            }

            const participatingCount = gameConfig.getParticipatingPlayerCount(true, false, false, true);

            return {
                current: participatingCount,
                max: mapConfig.maxMajorPlayers
            };
        } catch (e) {
            return { current: 0, max: 0 };
        }
    }

    /**
     * Update button enabled/disabled state
     */
    function updateButtonState(button) {
        if (!button) return;

        const counts = getPlayerCounts();
        if (counts.current < counts.max) {
            button.removeAttribute('disabled');
        } else {
            button.setAttribute('disabled', 'true');
        }
    }

    /**
     * Create and return the Add All button element
     */
    function createAddAllButton() {
        const addAllButton = document.createElement('fxs-button');
        addAllButton.classList.add('upl-add-all-button', 'my-2', 'mx-4');
        addAllButton.setAttribute('caption', 'LOC_UPL_ADD_ALL');
        addAllButton.setAttribute('data-tooltip-content', 'LOC_UPL_ADD_ALL_TOOLTIP');
        addAllButton.addEventListener('action-activate', function() {
            addAllAIPlayers();
            // Update state after a short delay to let the game update
            setTimeout(function() {
                const btn = document.querySelector('.upl-add-all-button');
                if (btn) updateButtonState(btn);
            }, 100);
        });
        return addAllButton;
    }

    /**
     * Check if button exists and inject if needed
     */
    function ensureButtonExists() {
        const advancedPanel = document.querySelector('advanced-options-panel');
        if (!advancedPanel) {
            return false;
        }

        // Check if button already exists
        let existingButton = advancedPanel.querySelector('.upl-add-all-button');
        if (existingButton) {
            // Button exists, just update its state
            updateButtonState(existingButton);
            return true;
        }

        // Find the player setup panel
        const playerSetupPanel = advancedPanel.querySelector('.player-setup');
        if (!playerSetupPanel) {
            return false;
        }

        // Find the "Add Player" button to insert before
        const addPlayerButton = playerSetupPanel.querySelector('fxs-chooser-item');
        if (!addPlayerButton) {
            return false;
        }

        // Create and insert the button
        const addAllButton = createAddAllButton();
        addPlayerButton.parentNode.insertBefore(addAllButton, addPlayerButton);
        updateButtonState(addAllButton);
        console.log(`${MOD_PREFIX} Add All button injected`);
        return true;
    }

    /**
     * Start checking for the panel and maintaining the button
     */
    function startButtonCheck() {
        if (buttonCheckInterval) return;

        buttonCheckInterval = setInterval(function() {
            const advancedPanel = document.querySelector('advanced-options-panel');
            if (advancedPanel) {
                ensureButtonExists();
            }
        }, 500);
    }

    /**
     * Initialize the mod
     */
    function initialize() {
        console.log(`${MOD_PREFIX} Initializing Add All button`);

        // Listen for player info changes to update button state
        engine.on('PlayerInfoChanged', function() {
            setTimeout(ensureButtonExists, 50);
        });

        // Start the periodic check
        startButtonCheck();

        // Also try to inject immediately if panel is already open
        ensureButtonExists();

        console.log(`${MOD_PREFIX} Add All button initialized`);
    }

    if (typeof engine !== 'undefined' && engine.whenReady) {
        engine.whenReady.then(initialize);
    } else {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initialize);
        } else {
            initialize();
        }
    }

})();
