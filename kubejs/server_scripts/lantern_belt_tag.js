// Sem tag de slot, o Corpse x Curios não devolve a lanterna ao belt depois da morte.
ServerEvents.tags('item', event => {
    event.add('curios:belt', '#beltborne_lanterns:lamps')
    event.add('accessories:belt', '#beltborne_lanterns:lamps')
})
