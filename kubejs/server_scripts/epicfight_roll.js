// O rolamento do Bosses'Rise anima só o modelo vanilla; no modo de combate do Epic Fight, toca a animação dele.
// shortcut: feito para single-player/LAN; EpicFightCapabilities cita classes de cliente e pode falhar em servidor dedicado.
const $RollAttachment = Java.loadClass('net.unusual.block_factorys_bosses.attachment.entity.RollAttachment');
const $EpicFight = Java.loadClass('yesman.epicfight.world.capabilities.EpicFightCapabilities');
const $Animations = Java.loadClass('yesman.epicfight.gameasset.Animations');
const rolling = {};

PlayerEvents.tick(event => {
    const player = event.player;
    const id = String(player.uuid);
    const roll = $RollAttachment.fromPlayer(player);
    const started = roll.isRolling() && !rolling[id];
    rolling[id] = roll.isRolling();
    if (!started) return;

    const patch = $EpicFight.getServerPlayerPatch(player);
    const direction = String(roll.getDirection().name());
    const combat = patch != null && patch.isEpicFightMode();
    console.info(`[epicfight_roll] ${direction}, modo de combate: ${combat}`);
    if (!combat) return; // fora do combate a animação original funciona

    const animations = {
        FORWARD: $Animations.BIPED_ROLL_FORWARD,
        BACKWARD: $Animations.BIPED_ROLL_BACKWARD,
        LEFT: $Animations.BIPED_STEP_LEFT,
        RIGHT: $Animations.BIPED_STEP_RIGHT
    };
    patch.playAnimationSynchronized(animations[direction], 0.0);
});
