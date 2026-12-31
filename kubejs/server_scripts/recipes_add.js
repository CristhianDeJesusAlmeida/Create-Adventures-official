// Shaped Recipes Handler

/**
 * @param {Internal.RecipeEventJS} event
 * @param {string|Item} output
 * @param {Array<string|null|undefined|Item>} ingredientsArray
 */
const robustShaped = (event, output, ingredientsArray) => {
    const totalIngredients = ingredientsArray.length;
    
    if (totalIngredients !== 4 && totalIngredients !== 9) {
        console.error(`[RobustShaped] Recipe for ${output} failed: Input array must be 4 or 9 elements. Found ${totalIngredients}.`);
        return;
    }

    const width = (totalIngredients === 9) ? 3 : 2;
    const allLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    
    const letterToItem = {};
    const itemToLetter = {};
    let nextLetterIndex = 0;

    const safeIngredients = ingredientsArray.map(item => {
        if (!item) return '';
        return (typeof item === 'string') ? item.trim() : item.toString().trim();
    });

    safeIngredients.forEach(cleanedIngredient => {
        if (cleanedIngredient.length > 0 && !(cleanedIngredient in itemToLetter)) {
            const letter = allLetters[nextLetterIndex++];
            itemToLetter[cleanedIngredient] = letter;
            letterToItem[letter] = cleanedIngredient;
        }
    });

    const pattern = [];
    let currentPatternRow = '';
    
    for (let i = 0; i < totalIngredients; i++) {
        let itemString = safeIngredients[i]; 
        let char = (itemString.length === 0) ? ' ' : itemToLetter[itemString];

        currentPatternRow += char;
        
        if ((i + 1) % width === 0) {
            pattern.push(currentPatternRow);
            currentPatternRow = '';
        }
    }

    event.shaped(output, pattern, letterToItem);
    console.log(`[RobustShaped] Created SHAPED (${width}x${width}) recipe for ${output}`);
};

// Array de Receitas Com Forma (Grid 2x2 ou 3x3 em formato linear)
const shapedRecipes = [
    
];

// Array de Receitas Sem Forma (Shapeless)
const shapelessRecipes = [
    {
        output: 'ars_creo:starbuncle_wheel',
        input: [
            'create:water_wheel', 
            'ars_nouveau:starbuncle_shards'
        ]
    }
];

// Array de Receitas de Trituração (Millstone + Crushing Wheels)
const crushingAndMillingRecipes = [
    {
        output: [
            CreateItem.of('create:rose_quartz', 0.35) // 35% de chance de 1 unidade
        ],
        input: 'create:rose_quartz_block'
    }
];

const crushingOnlyRecipes = [
    {
        output: [
            CreateItem.of('mekanism:nugget_osmium', 0.10)
        ],
        input: 'minecraft:cobbled_deepslate'
    }
];


// MAIN RECIPE EVENT
ServerEvents.recipes(event => {

    // Registra todas as receitas robustas (Grid 2x2 e 3x3)
    shapedRecipes.forEach(recipe => {
        robustShaped(event, recipe.output, recipe.input);
    });

    // Registra todas as receitas sem forma
    shapelessRecipes.forEach(recipe => {
        event.shapeless(recipe.output, recipe.input);
    });

    // Registra as receitas no Moinho (Millstone) e nas Rodas de Trituração (Crushing)
    crushingAndMillingRecipes.forEach(recipe => {
        event.recipes.create.crushing(recipe.output, recipe.input);
        event.recipes.create.milling(recipe.output, recipe.input);
    });

    // Ender Pearl renovável sem Endermen: fruta do coro -> olho do Ender (montagem sequencial) -> lixa -> pérola.
    // Método alternativo: o Perfect Processing já dá o olho lixando obsidiana chorona, sem pó de blaze. A lixa não devolve o pó, então pérola -> olho -> pérola nunca multiplica.
    event.recipes.create.sequenced_assembly(
        ['minecraft:ender_eye'],
        'minecraft:popped_chorus_fruit',
        [
            event.recipes.create.deploying('kubejs:incomplete_ender_eye', ['kubejs:incomplete_ender_eye', 'minecraft:blaze_powder']),
            event.recipes.create.pressing('kubejs:incomplete_ender_eye', 'kubejs:incomplete_ender_eye')
        ]
    ).transitionalItem('kubejs:incomplete_ender_eye').loops(2);

    // A lixa também vale no Bulk Sanding (ventilador atrás de Quicksand, do Create Dragons Plus), que reaproveita as receitas de lixa.
    event.recipes.create.sandpaper_polishing('minecraft:ender_pearl', 'minecraft:ender_eye');

    // Ficha de Desbloqueio do Backpacked: alternativa ao XP para liberar slots (o preço em fichas é igual ao preço em níveis).
    event.shaped('16x backpacked:unlock_token', [
        ' L ',
        'LPL',
        ' L '
    ], {
        L: 'minecraft:leather',
        P: 'create:precision_mechanism'
    });

});