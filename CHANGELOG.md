# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).
Versionamento: [SemVer](https://semver.org/lang/pt-BR/) adaptado para modpacks (ver `docs/CONTRIBUINDO.md`).

## [1.0.0] - Não lançado

Versão estimada pelos commits desde a v0.9.0: o NeoForge mudou de 21.1.248 para 21.1.265, o que conta como MAJOR na regra do projeto. Confirme antes de criar a tag.

### Adicionado
- Mods atualizados (experimental, ainda sem teste no jogo). Create Propulsion para 2.1, Via Romana para 3.0.4, Perfect Processing para 2.0.0. Os Tilt Adapters saíram no Create Propulsion 2.1 e a quest deles foi removida; a quest da Calculadora do Flight Control agora é do Localizador Espacial. Iron's Spells (o 4.0 quebra o Tunes 'n Tomes e o efiscompat), Ace's Spell Utils, Neo Origins, Origins Backgrounds, Create Deco e AsyncParticles ficaram na versão anterior.
- Livro de quests em construção, um capítulo por commit. Completos: Create e Aeronautics. Capítulos novos, gerados das receitas dos mods e ainda sem teste no jogo: Create New Age, Create Enchantment Industry, Armazenamento (Sophisticated, Storage Drawers, Functional Storage e Ender Storage), Addons do AE2 (Advanced AE e ExtendedAE), Create Diesel Generators, Culinária (Farmer's Delight e Cooking for Blockheads), Actually Additions, Kaleidoscope Cookery, Occultism e Create Steam 'n' Rails. Em andamento (ordem e conteúdo ainda por revisar): Introdução, O Começo, O Nether, O Fim, Mekanism, Oritech, AE2, Electrodynamics, Nuclear Science, Ars Nouveau, Iron's Spells, Apotheosis, Apotheosis Gear, Apothic Enchanting, Powah! e Immersive Engineering.
- Quests do jogo base ampliadas: O Começo (+14), O Nether (+8) e O Fim (+5), e a Introdução ganhou desempenho/shaders e um aviso de capítulos em construção.
- Quests: ordem conferida pelas receitas em AE2, Create, Immersive Engineering, Mekanism, Nuclear Science, Oritech, Ars Nouveau e Iron's Spells; 381 quests de Mekanism, Powah e Immersive Engineering ganharam descrição.
- Capítulos novos de quests: Create Crafts & Additions, Create: Extras, Armas (Simply Swords e Weapons of Miracles), Supplementaries, AppFlux e Aventura (Cataclysm, Alex's Mobs e Mowzie's).
- Mais capítulos de quests (sem teste no jogo): Create Ore Excavation, Ars Nouveau: Addons (Additions, Elemancy, Energistique e Ocultas) e Epic Fight e Cavaleiros (Epic Fight e Epic Knights).
- Capítulo Create Addons (sem teste no jogo): Stock Bridge, Trading Floor, Pattern Schematics, Cobblestone, Slice and Dice, Jetpack, Offroad, Dreams and Desires, Dragons Plus, Flight Control, Confectionery e Deco.
- Quests para os mods que não tinham nenhuma (sem teste no jogo): capítulos novos Alex's Caves e Sobrevivência (Legendary Survival Overhaul), e adições em Armas, Aventura, Aeronautics, Ars Nouveau: Addons, Oritech, Addons do AE2, Culinária, Iron's Spells, Armazenamento e O Começo.
- Resource pack Visual Traveler's Titles (títulos ilustrados ao entrar nas dimensões; ativar no menu de resource packs).
- Epic Fight: Curios Compat, para os itens dos slots do Curios aparecerem no modelo do Epic Fight.
- Golpes do Epic Fight para as 5 espadas e a maça do Creator Sword.
- Artifacts passa a usar só os slots do Curios, para os itens acompanharem a animação do Epic Fight (experimental, ainda sem teste no jogo).
- Epic Fight: o Wrought Helmet (Mowzie's Mobs) ganhou um modelo próprio, para não sair da cabeça na terceira pessoa.
- No modo de combate do Epic Fight, o rolamento do Bosses'Rise passa a usar a animação do Epic Fight, virando o corpo na diagonal.
- Aeronautics reorganizado em grade, um bloco por mod.
- Descrições das quests novas reescritas em português e inglês.
- No Sophisticated Storage, as quests de baú e barril viraram uma só, a do Upgrade Básico; barril limitado, shulker e tanque aceitam qualquer nível (ainda sem teste no jogo).
- As quests de nível do Sophisticated Storage (cobre a netherita) pedem o upgrade, que serve para baú e barril (ainda sem teste no jogo).
- Livro de quests organizado em grupos: Create, Tecnologia e Energia, Armazenamento e ME, Magia, Aventura e Combate, Culinária e Decoração. Introdução e os capítulos do Minecraft ficam no topo, fora de grupo.
- Capítulo Utils com os utilitários soltos (bússolas, serraria, Via Romana, bastões de construção, mesa portátil, lixeiras e Backpacked). Glifos entrou em Ars Nouveau, Apotheosis Gear em Apotheosis, e Ore Excavation, Enchantment Industry e Diesel Generators viraram Create: Indústria. Layout mais compacto em 14 capítulos.
- Capítulo Artifacts no grupo Aventura e Combate: uma quest por artefato (48) mais a do Mímico, em colunas por slot com um ícone em cima de cada uma; as 5 que estavam em Aventura foram para ele. O capítulo só conclui com os 48 artefatos e o Mímico (ainda sem teste no jogo).
- Addons de Create e Create Aeronautics: Aeroworks, Gadgets & Gizmos, Simulated Copycats, Propulsion: Simulated, Offroad: Narrow Roads, Connected e Dreams & Desires. Também Via Romana (viagem rápida por estradas) e Dreams Menu (menu principal 3D, com cutscenes ao entrar e sair do mundo; ainda sem teste no jogo).
- Sophisticated Core, Backpacks e Storage, com resource packs para combinar com o Create.
- Mochila do Backpacked ampliada para 15 × 8 (120 slots), liberados com XP (até 30 níveis por slot) ou com a Ficha de Desbloqueio, que ganhou receita.
- Mods de qualidade de vida e desempenho: lambdynamiclights, e4mc, Extreme Sound Muffler, janela sem borda, Studious Keybinds, Nature's Compass, mais controle de voo e câmera.
- Resource packs opcionais e shader Complementary Unbound, que começa desligado.
- Receitas do KubeJS: osmium gerado de forma justa e ajustes no Rose Quartz.
- `kubejs/config/packicon.png` entra no pack de propósito: é o ícone da instância ao abri-la.
- Configuração do Ars Nouveau sem o livro inicial: o caderno agora é a recompensa da primeira quest.

### Alterado
- Create Deep Seas atualizado de 3.4.8 para 3.4.9 (Headlight, arpão, canhão de desentupidor e correções de inundação), com quests para os três itens novos no capítulo Aeronautics; ainda sem teste no jogo.
- NeoForge atualizado de 21.1.248 para 21.1.265 (exigido por mods novos; passou antes por 21.1.252 e 21.1.256).
- Pack com 282 mods.
- Linhas de dependência escondidas em todos os capítulos de quests.

### Corrigido
- Ordem das quests do Powah!, do Electrodynamics e do Mekanism refeita a partir das receitas dos próprios mods.
- Progressão inicial do AE2: Carregador, Manivela e Bússola do Céu vêm antes da Pedra do Céu e das prensas do Cubo Misterioso. Removida a Estação de Segurança, que não existe no AE2 1.21.1.
- Quest do andesito em O Começo com o ID que o capítulo do Create espera.
- Todas as quests com dependência exigem que todas as anteriores estejam concluídas.
- Receitas do Rose Quartz sem o loop infinito.
- Mods marcados como só de servidor (`ai-improvements`, `applied-kubejs`, `biolith`, `epic-fight-weapons-compat` e `yungs-better-end-island`) agora instalam no cliente. O `c2me-ocl` continua só no servidor, porque exige Java 25.
- Hashes do `index.toml` calculados com quebras de linha LF, o que evita o erro de download de arquivos no packwiz-installer.

### Removido
- Tank fix, compat Aeronautics x Curios e integrações Sophisticated x Create antigas, incompatíveis com o Sophisticated novo ou que derrubavam o jogo.
- Third person e alguns mods trocados por outros mais leves para computadores mais fracos.

## [0.9.0] - 2026-11-17
### Adicionado
- Scripts do KubeJS (`main.js`, receitas, pilhas, chave inglesa), configs comuns e de cliente, `defaultoptions.txt` e o ícone do pack.
- Resource packs Better Lanterns e Enhanced Boss Bars, e o shader Complementary Unbound.

## [0.8.0] - 2026-11-17
### Adicionado
- KubeJS e seus addons (Applied, Ars Nouveau, Create, Mekanism, Oritech) e LootJS.
- Mods FTB: Library, Teams, Chunks, Filter System, JEI Extras, Quests, Quests Optimizer, Ranks, Ultimine e XMod Compat.

## [0.7.0] - 2026-11-17
### Adicionado
- Interface e qualidade de vida: Accessories, AppleSkin, Jade, JourneyMap, Mouse Tweaks, Inventory Sorter, Trash Cans, Universal Sawmill, Wet Backpacks e outros.

## [0.6.0] - 2026-11-16
### Adicionado
- Comida: Farmer's Delight, Kaleidoscope Cookery, Cooking for Blockheads, Create Central Kitchen e Create Confectionery.
- Origens: NeoOrigins e seus addons.
- Decorações: Athena CTM, Chipped, Handcrafted e Supplementaries.

## [0.5.0] - 2026-11-15
### Adicionado
- Aventura e combate: Epic Fight e compats, Cataclysm, Mowzie's Mobs, Alex's Mobs e Caves, Artifacts, Lootr, Simply Swords e estruturas.

## [0.4.0] - 2026-11-15
### Adicionado
- Magia: Apotheosis, Ars Nouveau e addons, Iron's Spells 'n Spellbooks, Occultism e Tunes 'n Tomes.

## [0.3.0] - 2026-11-15
### Adicionado
- Tecnologia: AE2 e addons, Oritech, Mekanism e addons, Electrodynamics, Nuclear Science, Voltaic, Immersive Engineering, Storage Drawers, Actually Additions e Powah!.

## [0.2.0] - 2026-11-15
### Adicionado
- Create e addons, incluindo Create Aeronautics, Sable e Copycats.

## [0.1.0] - 2026-11-15
### Adicionado
- Estrutura do pack para Minecraft 1.21.1 com NeoForge 21.1.248: `.gitignore`, `.gitattributes`, `.packwizignore`, README e guia de contribuição.
- Bibliotecas e mods de desempenho, como Sodium, Iris, ModernFix e C2ME.
