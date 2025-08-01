

(() => {
    // Values are added to the default move speed.
    // For example, if walkSpeedOffset is 1, the player will walk at a speed of 5 instead of the default 4.
    // By default, dashing adds 1 to your current speed. Leave dashModifierOffset at 0 to keep this behavior.
    // The dashModifierOffset is added to the default dash modifier. For example, if dashModifierOffset is 1,
    // then dashing will add 2 to your current speed instead of the default 1.
    // Negative values and decimals are allowed.
    const walkSpeedOffset = 2; // modify default walk speed
    const dashModifierOffset = 0;
    const boatSpeedOffset = 0;
    const shipSpeedOffset = 0;
    const airshipSpeedOffset = 0;

    const _Game_Player_realMoveSpeed = Game_Player.prototype.realMoveSpeed;
    Game_Player.prototype.realMoveSpeed = function() {
        let moveSpeed = _Game_Player_realMoveSpeed.call(this);
        if (this.isInBoat()) {
            moveSpeed += boatSpeedOffset;
        } else if (this.isInShip()) {
            moveSpeed += shipSpeedOffset;  
        } else if (this.isInAirship()) {
            moveSpeed += airshipSpeedOffset;  
        } else {
            moveSpeed += walkSpeedOffset;
        }
        if (this.isDashing()) {
            moveSpeed += dashModifierOffset;
        }
        return moveSpeed;
    };
})();

