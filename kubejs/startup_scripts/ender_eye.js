// Item de transição da montagem sequencial do Ender Eye (ver server_scripts/recipes_add.js)
StartupEvents.registry('item', event => {
    event.create('incomplete_ender_eye', 'create:sequenced_assembly')
        .texture('minecraft:item/ender_eye')
        .displayName('Incomplete Ender Eye');
});
