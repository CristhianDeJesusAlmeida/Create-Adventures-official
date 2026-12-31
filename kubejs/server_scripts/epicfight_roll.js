// O rolamento do Bosses'Rise anima só o modelo vanilla; no modo de combate do Epic Fight, toca a animação dele.
// shortcut: feito para single-player/LAN; EpicFightCapabilities cita classes de cliente e pode falhar em servidor dedicado.
const $RollAttachment = Java.loadClass('net.unusual.block_factorys_bosses.attachment.entity.RollAttachment');
const $EpicFight = Java.loadClass('yesman.epicfight.world.capabilities.EpicFightCapabilities');
const $Animations = Java.loadClass('yesman.epicfight.gameasset.Animations');
const rolling = {};
const turning = {}; // rolamentos em modo de combate: ponto de partida, para virar o corpo

PlayerEvents.tick(event => {
    const player = event.player;
    const id = String(player.uuid);
    const roll = $RollAttachment.fromPlayer(player);
    const started = roll.isRolling() && !rolling[id];
    rolling[id] = roll.isRolling();

    // Na diagonal o Bosses'Rise anda torto mas diz FORWARD/BACKWARD: vira o modelo para onde o jogador está indo.
    const turn = turning[id];
    if (turn && !started) {
        const current = $EpicFight.getServerPlayerPatch(player);
        if (!roll.isRolling()) {
            if (current != null) current.disableModelYRot(true);
            delete turning[id];
        } else if (!turn.done && ++turn.ticks >= 2 && current != null) {
            const dx = player.x - turn.x;
            const dz = player.z - turn.z;
            if (dx * dx + dz * dz > 0.04) {
                const yaw = Math.atan2(-dx, dz) * 180 / Math.PI + turn.offset;
                current.setModelYRot(yaw, true);
                turn.done = true;
                console.info(`[epicfight_roll] corpo virado para ${Math.round(yaw)}`);
            }
        }
    }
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
    if (direction === 'FORWARD' || direction === 'BACKWARD') {
        // para trás a animação anda de costas, por isso os 180 graus
        turning[id] = { x: player.x, z: player.z, ticks: 0, done: false, offset: direction === 'BACKWARD' ? 180 : 0 };
    }
});
