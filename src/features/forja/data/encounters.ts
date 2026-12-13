import { Patamar } from '../types/t20';

export interface EncounterEntry {
  min: number;
  max: number;
  text: string;
}

export interface TerrainTable {
  id: string;
  name: string;
  group: 'Terreno' | 'Região';
  entries: EncounterEntry[];
}

export const PATAMAR_ENCOUNTER_BONUS: Record<Patamar, number> = {
  Iniciante: 0,
  Veterano: 30,
  Campeão: 70,
  Lenda: 110,
  'L+': 110,
};

// All 18 official tables from Apêndice D: Encontros Aleatórios (Ameaças de Arton, pp. 423-431)
export const ENCOUNTER_TABLES: TerrainTable[] = [
  // ================ 11 TERRENOS ================
  {
    id: 'aquatico',
    name: 'Terreno: Aquático',
    group: 'Terreno',
    entries: [
      { min: 1, max: 2, text: '1 hynne dormente se afogando' },
      { min: 3, max: 10, text: '1d3 bandidos comuns ou 1d3 piratas' },
      { min: 11, max: 30, text: '1 baú de tesouro (ND 2–3) disputado por 1d4+2 piratas' },
      { min: 31, max: 40, text: '1 elfo-do-mar pescador e 1 escudeiro ou 1 canceronte' },
      { min: 41, max: 60, text: '1 dragão filhote dos rios ou 2 lacedons' },
      { min: 61, max: 80, text: '1d3 platans, tempestade em alto-mar ou 1 enxame de águas-vivas' },
      { min: 81, max: 100, text: '1 capitão pirata ou 1 homem-piranha capitão com 1d6+1 homens-piranhas' },
      { min: 101, max: 125, text: '2 águas-vivas gigantes, 1d4+1 corganns ou 1 nereida' },
      { min: 126, max: 145, text: '1 namasqall ou 1 dragão venerável dos recifes' },
      { min: 146, max: 160, text: '1 canceronte de guerra ou 1 lobo do mar com 2 capitães e 2d8 piratas' },
      { min: 161, max: 185, text: '1 Enguia Rainha ou 1 kraken emergindo do abismo' },
      { min: 186, max: 200, text: '1 kaiju com deslocamento de natação' },
      { min: 201, max: 300, text: '1 Dragão-Real (frio) e 1d4 dragões veneráveis (frio)' },
    ],
  },
  {
    id: 'artico',
    name: 'Terreno: Ártico',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1d4 zumbis ou 1 carcaju furioso' },
      { min: 11, max: 30, text: '1d3+1 lobos ou 1 aquin’ne' },
      { min: 31, max: 50, text: '1 soterrado vagante ou 1 minotauro da Manada com 1 lobo-das-cavernas' },
      { min: 51, max: 70, text: '1 ogro, avalanche ou 1 glacioll' },
      { min: 71, max: 100, text: '1 minotauro chefe da Manada, 1 mamute ou 1 troll das cavernas' },
      { min: 101, max: 125, text: '2 golens de Nor enormes ou 1 dragão bicéfalo (eletricidade e frio)' },
      { min: 126, max: 145, text: '1d4+2 vermes do gelo larvas ou 1 hallus’tir' },
      { min: 146, max: 160, text: '2 dracomantes superiores (frio) ou 1 verme do gelo adulto' },
      { min: 161, max: 185, text: '2 ezzayn ou 1 necrodraco lich' },
      { min: 186, max: 200, text: 'Ninho de vermes do gelo (2 adultos e 2d4 larvas)' },
      { min: 201, max: 300, text: 'Corte rubra invernal (1 reishid líder, 1 avatar de Aharadak e 2d4 aspectos)' },
    ],
  },
  {
    id: 'tormenta',
    name: 'Terreno: Área de Tormenta',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1 armadilha viva (arame farpado, virote, fosso ou lâmina)' },
      { min: 11, max: 30, text: 'Insanidade da Tormenta (1d6 PM, Von CD 14) ou fenômeno rubro' },
      { min: 31, max: 50, text: '1d2 maníacos lefou ou 1 uktril' },
      { min: 51, max: 70, text: '1d3 infectos ou 1d4 iniciados da agonia' },
      { min: 71, max: 90, text: '1 geraktril com 2 maníacos lefou ou 1 alma acorrentada' },
      { min: 91, max: 100, text: '1 enxame infernal ou 1 senhor do gigante rubro (forma inicial)' },
      { min: 101, max: 125, text: '1d4 veridak ou 1 dragão feral corrompido' },
      { min: 126, max: 145, text: '1 morgadrel, 1 arquibruxo da Tormenta ou 1 reishid líder com 2d4 zyrrinaz' },
      { min: 146, max: 160, text: '1 thuwarokk, 2 esmagadores coletivos ou 1 ezzayn especial' },
      { min: 161, max: 185, text: '1d4+1 elementais corrompidos ou Fábrica de esmagadores' },
      { min: 186, max: 200, text: 'Templo de Aharadak com 1 avatar de Aharadak e 2d4 ezzayn especiais' },
      { min: 201, max: 300, text: 'Gatzvalith faz promessas de poder aos personagens' },
    ],
  },
  {
    id: 'colina',
    name: 'Terreno: Colina',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1d4+2 cascavéis ou 1d4+2 gali-gali' },
      { min: 11, max: 35, text: '4 gnolls capangas, 1 jagunço e 1 capanga ou 2 perdigueiros trolls' },
      { min: 36, max: 65, text: 'Grama carnívora, 1 kobold veterano com 4 patrulheiros ou 1 gorlogg alfa' },
      { min: 66, max: 90, text: '1 grifo, 1 rinoceronte lanoso ou 2 leões caçando 1 rinoceronte' },
      { min: 91, max: 100, text: '2 tendrículos ou 4 serpes sobrevoando a colina' },
      { min: 101, max: 125, text: '1 gnoll xamã de Megalokk + 2 líderes de alcateia ou 1 keylor e 2 chefes da Manada' },
      { min: 126, max: 145, text: '2 ogros capangas ou 2 matronas gnolls com 2d4+2 filibusteiros' },
      { min: 146, max: 160, text: '2 mantícoras primais, 2 golens de ferro superiores ou 2 nuvens de estirges' },
      { min: 161, max: 185, text: '4 golens de pedra (monólito com 1 gnoll Vuul’rak) ou 1 Dragão-Real (eletricidade)' },
      { min: 186, max: 200, text: 'A Catástrofe Rara (4 nuvens de estirges)' },
      { min: 201, max: 300, text: 'A Horda Risonha (2 gnolls Vuul’rak, 2 totens do trovão e alcateia completa)' },
    ],
  },
  {
    id: 'deserto',
    name: 'Terreno: Deserto',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1d4 cascavéis ou 1 pakk' },
      { min: 11, max: 35, text: '1d3+1 bandidos sar-allan, 1 trog e 1 terrier ou 1 trog caçador' },
      { min: 36, max: 60, text: '1 iniciado da agonia, 4 bandidos ligeiros ou 2 chacais zumbis' },
      { min: 61, max: 80, text: '1 iniciado de Sszzaas com 1d4 najas ou 2 feras-vassalo' },
      { min: 81, max: 100, text: '2 gatunos em tempestade de areia, 1 ber-baram ou cultistas de Sszzaas' },
      { min: 101, max: 125, text: '2 pamgras, 1 hidra do deserto ou 1 sacerdote da agonia com 1d6+2 fanáticos' },
      { min: 126, max: 145, text: '1 lagash, 1 serpentaar ou 1 fera-mãe com 2d6 feras-líder' },
      { min: 146, max: 160, text: '1 reishid líder, 2 senhores das múmias ou 1 golem de matéria vermelha' },
      { min: 161, max: 185, text: '1 górgona matriarca com 4 elementais do veneno ou 1 Dragão-Real' },
      { min: 186, max: 200, text: 'Grande Enxame (1 avatar de Aharadak, 4 ezzayn e 2d10 líderes fanáticos)' },
      { min: 201, max: 300, text: 'Novos Zarkhassianos (1 Nastarrath, 1d6+2 celebrantes e 2d6 nagahs)' },
    ],
  },
  {
    id: 'floresta',
    name: 'Terreno: Floresta',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1 kobold patrulheiro perdido ou 1 terrier' },
      { min: 11, max: 35, text: '2 gnolls capangas, 1d4 ursos pandas ou tropa de tentacutes' },
      { min: 36, max: 60, text: 'Grama carnívora, 1d4 enxames larvais ou 1d4+1 lagartos perseguidores' },
      { min: 61, max: 80, text: '1 tigre-de-Hyninn ou 1 carrasco de Lena' },
      { min: 81, max: 100, text: '1d6+2 aranhas gigantes, 2 defeituosos ou 1 xamã de Megalokk com 1 serpe' },
      { min: 101, max: 125, text: '2 entes, 1 bruxa goblin ou 1d4+2 tendrículos' },
      { min: 126, max: 145, text: 'Caçada Primal (centauro chefe + xamãs) ou 1 dragão venerável (veneno)' },
      { min: 146, max: 160, text: '1 gnoll Vuul’rak, 1 ezzayn explorador ou 2 razza’kham' },
      { min: 161, max: 185, text: '4 dragões veneráveis disputando território ou 1 Vuul’rak vs 1 nuvem de estirges' },
      { min: 186, max: 200, text: 'Coração da Selva (1 dragão venerável ácido, 4 totens e 4 tanaloom)' },
      { min: 201, max: 300, text: 'Fúria Monstruosa (4 totens do Rei-Tirano e 2 nuvens de estirges)' },
    ],
  },
  {
    id: 'montanha',
    name: 'Terreno: Montanha',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1 lobo ou 1 carcaju' },
      { min: 11, max: 35, text: '4 lobos, armadilha de bloco de pedra ou 1 pantera espreitando' },
      { min: 36, max: 65, text: '1 chefe de gangue com 1d4 capangas, 1 urso pardo ou 1 orc chefe com 1d4+1 orcs' },
      { min: 66, max: 90, text: '3 ursos-coruja ou 1 ogro caçador' },
      { min: 91, max: 100, text: '1d4+1 cães do inferno ou 1d4 serpes com 1 serpe anciã' },
      { min: 101, max: 125, text: '2 tengus + 1 daitengu, 1d4+2 ogros furiosos ou 1 dragão bicéfalo' },
      { min: 126, max: 145, text: '1 concílio forjador vs 1 dragão feral ou 1 fantasma ancestral' },
      { min: 146, max: 160, text: '1 grande tachygloss, 2 tanaloom + dragão venerável ou 2 razza’kham' },
      { min: 161, max: 185, text: '2 hobgoblins gladiadores + horda goblin ou 2 vermes do gelo adultos' },
      { min: 186, max: 200, text: 'Ateliê Rubro (2 golens de matéria vermelha, 1 senhor do gigante rubro e 1d6 esmagadores)' },
      { min: 201, max: 300, text: 'O Despertar dos Monstros (1d4 kaiju)' },
    ],
  },
  {
    id: 'pantano',
    name: 'Terreno: Pântano',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1d3 glops ou 1d4+1 garras-zumbi' },
      { min: 11, max: 35, text: '1 trog caçador ou 1 elemental do veneno pequeno' },
      { min: 36, max: 60, text: '1 garra-zumbi enxame ou 1d4 gnolls saqueadores e 1 xamã' },
      { min: 61, max: 80, text: '1 basilisco, ninhada de dragões filhotes (ácido) ou 1 finntroll caçador' },
      { min: 81, max: 100, text: '1 fantasma, 1d6+2 tatus-montanha ou 1 cocatriz-real e 1d3+1 cocatrizes' },
      { min: 101, max: 125, text: '2 elementais do veneno médios, 1 hidra submersa ou 1 serpe anciã' },
      { min: 126, max: 145, text: '1 necrodraco esqueleto/zumbi ou 1 alto sacerdote finntroll com elemental grande' },
      { min: 146, max: 160, text: '2 serpentaar, 2 tiranos do Terceiro em dragões ou 1 horda de otyughs' },
      { min: 161, max: 185, text: '2 cemitérios vivos ou 1 necrodraco lich' },
      { min: 186, max: 200, text: 'Laboratório abandonado (1 lich de Aslothia, 1 cemitério vivo e 4 vampiros)' },
      { min: 201, max: 300, text: '1 Dragão-Real (ácido) e 1d6+2 dracomantes superiores' },
    ],
  },
  {
    id: 'planicie',
    name: 'Terreno: Planície',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1d4 bandidos comuns, 1 bandido ligeiro ou 1 t’peel' },
      { min: 11, max: 35, text: '1d4 gnolls capangas ou 1 pantera furtiva caçando' },
      { min: 36, max: 60, text: '1 gnoll xamã de Allihanna e 1 hiena, 1 leão ou 1 duplo disfarçado' },
      { min: 61, max: 80, text: '3 goblins de sombreiro ou 1 líder pistoleiro com 2 pistoleiros' },
      { min: 81, max: 100, text: '1 gnoll xamã de Megalokk com 4 saqueadores ou 1 golem de bronze enguiçado' },
      { min: 101, max: 125, text: '1 cavaleiro e 1 clérigo de Kally, 1 tigre-de-Hyninn primordial ou 1 matrona gnoll' },
      { min: 126, max: 145, text: '1 concílio forjador, 1 chapéu-preto vs demônio da pólvora ou 2 golens de pedra' },
      { min: 146, max: 160, text: '1 gnoll Vuul’rak, 2 dragões veneráveis (eletricidade) ou 1 nuvem de estirges' },
      { min: 161, max: 185, text: '1d6+2 hallus’tir ou 1 Dragão-Real (eletricidade)' },
      { min: 186, max: 200, text: '2d6 dracomantes superiores invocando o avatar de Kallyadranoch' },
      { min: 201, max: 300, text: 'A Horda Risonha (2 gnolls Vuul’rak, totens e alcateia lendária)' },
    ],
  },
  {
    id: 'masmorra',
    name: 'Terreno: Subterrâneo / Masmorra',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1 kill’bone vs 1 perdigueiro troll ou 1 slark no teto' },
      { min: 11, max: 30, text: '1 enxame larval ou 1 turba de zumbis' },
      { min: 31, max: 50, text: '4 orcs combatentes e 1 orc veterano ou 1 nagah dormente disfarçada' },
      { min: 51, max: 70, text: '1 basilisco, 1 finntroll caçador ou 1 trog rei dos túneis' },
      { min: 71, max: 100, text: '1 cavaleiro finntroll, 2 armeiros de Tenebra ou 1 troll das cavernas' },
      { min: 101, max: 125, text: '1 orc mutante superior, 1 mortalha ou 1 golem de pedra' },
      { min: 126, max: 145, text: 'Cabala Tenebrista, 1 golem de ferro superior ou 1 arcanista + alto sacerdote finntroll' },
      { min: 146, max: 160, text: '2 brawar, 2 arcanistas finntroll com 4 trolls ou 1 cemitério vivo' },
      { min: 161, max: 185, text: '1 rival espelho por membro do grupo ou 1 necrodraco lich' },
      { min: 186, max: 200, text: 'Conventículo Escravagista (1 Dragão-Real psíquico e 2d6 arcanistas finntroll)' },
      { min: 201, max: 300, text: '1 Dragão-Real (psíquico) e 1d4 dragões veneráveis (psíquico)' },
    ],
  },
  {
    id: 'urbano',
    name: 'Terreno: Urbano',
    group: 'Terreno',
    entries: [
      { min: 1, max: 10, text: '1d3+1 bandidos comuns ou 1 t’peel furtando pertences' },
      { min: 11, max: 35, text: '4 devotos de Hyninn manhosos ou 1d4 pakks causando incêndio' },
      { min: 36, max: 60, text: '1d4 gnolls saqueadores ou 2 gárgulas imóveis no telhado' },
      { min: 61, max: 80, text: '1 chefe de gangue com 2d4 bandidos ligeiros, 1 gangue goblin ou 4 jagunços' },
      { min: 81, max: 100, text: '2 iniciados de Sszzaas, 1 caçador de impuros ou 1 forjador litúrgico' },
      { min: 101, max: 125, text: '1 dragão adulto dos segredos disfarçado ou 1 chapéu-preto' },
      { min: 126, max: 145, text: '1 centurião de elite + decúrias, 1 fantasma ancestral ou clero de Kally atacando' },
      { min: 146, max: 160, text: '1 dragão venerável (trevas) com 1 governador corrupto ou 1 cemitério vivo' },
      { min: 161, max: 185, text: '2 soldados superiores ou 2 liches de Aslothia' },
      { min: 186, max: 200, text: 'Falsa Congregação (2 sszzaazitas celebrantes invocando Nastarrath)' },
      { min: 201, max: 300, text: 'Invasão do Templo da Pureza Divina (1d6 soldados superiores e 1d6 colossos supremos)' },
    ],
  },

  // ================ 7 REGIÕES ESPECIAIS ================
  {
    id: 'aslothia',
    name: 'Região: Aslothia',
    group: 'Região',
    entries: [
      { min: 1, max: 10, text: '2 garras-zumbi ou 1 carniçal' },
      { min: 11, max: 35, text: '1d4 zumbis, 1 lacedon ou 2 esqueletos' },
      { min: 36, max: 65, text: '1 ogro esqueleto, 1d4 chacais zumbi ou 4 carniçais e 1 lívido' },
      { min: 66, max: 90, text: '1 aparição ou mercenários de Aslothia com líder' },
      { min: 91, max: 100, text: '1 wisphago ou 1 morgue’raz' },
      { min: 101, max: 125, text: '1 mortalha ou 1 capitão afogado com 2d4+1 afogados' },
      { min: 126, max: 145, text: '2 alzeras, 2 vampiros ou 1 senhor das múmias e 2 múmias' },
      { min: 146, max: 160, text: '1 lich e 1 necrodraco esqueleto ou 1 cemitério vivo' },
      { min: 161, max: 185, text: '4 necrodracos zumbis ou 1 lich de Aslothia com escolta' },
      { min: 186, max: 200, text: '1 necrodraco lich' },
      { min: 201, max: 300, text: 'Festa Fúnebre (1d4 liches de Aslothia, 2d6 vampiros e 1 cemitério vivo)' },
    ],
  },
  {
    id: 'reinado',
    name: 'Região: Estradas do Reinado',
    group: 'Região',
    entries: [
      { min: 1, max: 10, text: '4 bandidos comuns tentando roubar o grupo' },
      { min: 11, max: 35, text: '2 guardas patrulhando, 1 chefe bandido com 2 capangas ou 1 sacerdote de Hyninn' },
      { min: 36, max: 60, text: '1 grifo atacando um mercador, 2 gorloggs ou 1 ogro cobrando pedágio na ponte' },
      { min: 61, max: 80, text: '1 bugbear sentinela + 4 goblins, 1 gangue goblin ou 3 goblins de sombreiro' },
      { min: 81, max: 100, text: '1 chefe de quadrilha com capanga minotauro ou 1 líder pistoleiro com 3 pistoleiros' },
      { min: 101, max: 125, text: '2 altos sacerdotes de Hyninn, trio de caçadores ou 1 dragão bicéfalo' },
      { min: 126, max: 145, text: '1d4+1 golens de bronze ou 1 devorador de medos com 2 bruxas goblins' },
      { min: 146, max: 160, text: '1 hobgoblin gladiador, 1 dragão celestial adulto ou 1 nagah encantadora + retalhadores' },
      { min: 161, max: 185, text: '4 golens de ferro superiores ou 2 sszzaazitas celebrantes disfarçados' },
      { min: 186, max: 200, text: '1 Dragão-Real (essência)' },
      { min: 201, max: 300, text: 'Tarso, Dragão-Rei dos Mortos, pedindo um sorvete' },
    ],
  },
  {
    id: 'galrasia',
    name: 'Região: Galrasia',
    group: 'Região',
    entries: [
      { min: 1, max: 10, text: '1 enxame de gali-gali ou 1d4 jiboias' },
      { min: 11, max: 35, text: '1d4+1 piratas, 2 najas ou 1 galhada fêmea' },
      { min: 36, max: 60, text: '1 alcateia de lobos-das-cavernas, 1 sucuri ou 2 pteros ceifadores' },
      { min: 61, max: 80, text: '1d3+1 ceratops guerreiros, 2 burafontes ou 1 ptero do céu infinito' },
      { min: 81, max: 100, text: '1 gorlogg alfa com 1d4+2 gorloggs ou 1d3+1 uraghians jovens' },
      { min: 101, max: 125, text: '1 xamã de Sarana + velocis, 1 ceratops chefe ou 1 árvore-matilha' },
      { min: 126, max: 145, text: '1 rei-tirano vs 1 tuntram ou 1 dragão venerável da equidade' },
      { min: 146, max: 160, text: '1d3+1 grandes battham, 1 razza’kham ou 1 voracis rainha invocando totem' },
      { min: 161, max: 185, text: '1 Dragão-Real (veneno) ou 1 kaiju adormecido' },
      { min: 186, max: 200, text: 'Conflagração Elemental (1 hallus’tir, 1 namasqall, 1 serpentaar e 1 tanaloom)' },
      { min: 201, max: 300, text: '1 Rubi da Virtude protegido por armadilha sussurro de Sszzaas (+10 CD)' },
    ],
  },
  {
    id: 'tauron',
    name: 'Região: Império de Tauron',
    group: 'Região',
    entries: [
      { min: 1, max: 20, text: '1 capanga, 2 piratas ou 1 legionário patrulhando' },
      { min: 21, max: 50, text: '2 bandidos selvagens, 1 infecto ou 2 capangas minotauros' },
      { min: 51, max: 70, text: '2 maníacos lefou + iniciado, 1 capelão de guerra ou 1 minauro arcanista com 2 fúrias' },
      { min: 71, max: 100, text: '2 decúrias ou 4 arqueiros escravos com 1 governador corrupto' },
      { min: 101, max: 125, text: 'Gladiadores táuricos em arena ou 1 chapéu-preto atrás de foragido' },
      { min: 126, max: 145, text: '1 morgadrel ou 1 arquibruxo da Tormenta com 4 geraktril' },
      { min: 146, max: 160, text: '1 senhor do gigante rubro (forma final), 1 ezzayn ou 2 elementais corrompidos' },
      { min: 161, max: 185, text: 'Arcanistas tapistanos testando armadura do Devorador ou 4 thuwarokk' },
      { min: 186, max: 200, text: '1 avatar de Aharadak em manifestação da Tormenta' },
      { min: 201, max: 300, text: 'A Marcha da Centúria Rubra (avatar de Aharadak, 20 zyrrinaz e legião insana)' },
    ],
  },
  {
    id: 'sanguinarias',
    name: 'Região: Montanhas Sanguinárias',
    group: 'Região',
    entries: [
      { min: 1, max: 20, text: '1d4+1 cascavéis, 1 trog anão bruto ou 1d4 enxames larvais' },
      { min: 21, max: 50, text: '1 aranha gigante, 1d3+1 lagartos perseguidores ou 1 lobo-das-cavernas com 2 lobos' },
      { min: 51, max: 70, text: 'Avalanche, 1 gigante esqueleto ou 1d3+1 grifos' },
      { min: 71, max: 100, text: '1d4+1 cerianthar, 1 centopeia-dragão, 4 cães do inferno ou 1d4+2 basiliscos' },
      { min: 101, max: 125, text: '2 serpes anciãs, 1d3+1 uraghians adultos ou 2 oxxdons imensos' },
      { min: 126, max: 145, text: '1 mantícora primal ou templo de Kally (1 alto clérigo e 2 cavaleiros)' },
      { min: 146, max: 160, text: '1 grande tachygloss, 1 vagalhão kobold ou 2 razza’kham caçando' },
      { min: 161, max: 185, text: '2 ezzayn especiais ou 1 Dragão-Real (fogo)' },
      { min: 186, max: 200, text: '2 kaiju brigando por território' },
      { min: 201, max: 300, text: 'O Kishinauros em seu local de descanso' },
    ],
  },
  {
    id: 'purista',
    name: 'Região: Supremacia Purista',
    group: 'Região',
    entries: [
      { min: 1, max: 20, text: '1 recruta purista, 4 goblins fugitivos ou 1 chefe bandido' },
      { min: 21, max: 50, text: '1 purificado fugitivo, 1d4+2 recrutas, 1 sargento-mor ou 1d4 soldados puristas' },
      { min: 51, max: 80, text: '2 corcéis de comando, 1 dançarino de guerra ou 2 capelães de guerra' },
      { min: 81, max: 100, text: '2 soldados blindados ou 1 capitão-baluarte com 1 capelão e 2 sargentos-mor' },
      { min: 101, max: 125, text: '1d6+1 guerreiros perpétuos, 2 caçadores + 1 cavaleiro do leopardo ou companhia blindada' },
      { min: 126, max: 145, text: '1 arcano de guerra veterano + 2 golens de bronze ou 1 kishin com 1d6+2 bispos de guerra' },
      { min: 146, max: 160, text: '1 golem de ferro superior + 1 colosso supremo ou 4 arcanos de guerra veteranos' },
      { min: 161, max: 185, text: '2 golens de ferro superiores + 1 soldado superior ou 4 colossos supremos' },
      { min: 186, max: 200, text: '1d6+2 soldados superiores' },
      { min: 201, max: 300, text: 'Comando do Templo da Pureza Divina (1d6 soldados superiores, 1d6 colossos e 2d6 bispos)' },
    ],
  },
  {
    id: 'lamnor',
    name: 'Região: Ruínas de Tyrondir / Lamnor',
    group: 'Região',
    entries: [
      { min: 1, max: 20, text: '1d4+1 goblins salteadores, 2d4 ratos gigantes ou 1 zumbi peçonha' },
      { min: 21, max: 50, text: '1 turba de zumbis, 1 ogro esqueleto ou 1 goblin engenhoqueiro' },
      { min: 51, max: 80, text: '1 arauto de Thwor, 1 tigre-de-Hyninn ou 1 hobgoblin mago de batalha + 2 soldados' },
      { min: 81, max: 100, text: '1 bugbear guarda-costas + 1d3+1 sentinelas ou 1 goblin de ferro mark II + 4 goblins-bomba' },
      { min: 101, max: 125, text: '1 devorador de medos, 2 sombras de Thwor ou 1 engenho de guerra goblin com comandante' },
      { min: 126, max: 145, text: '1 horda goblin ou 1 fantasma ancestral e 4 fantasmas nas ruínas' },
      { min: 146, max: 160, text: '1 necrodraco zumbi em lodo negro, 1d4+2 tigres-de-Hyninn primordiais ou 1 cemitério vivo' },
      { min: 161, max: 185, text: '1 lobo do mar + Frota Áurea ou 1 hobgoblin gladiador com 1 sszzaazita celebrante' },
      { min: 186, max: 200, text: '1 necrodraco lich invocando 1 falange a cada 1d4 rodadas' },
      { min: 201, max: 300, text: '1 sangue do Ayrrak, 4 hobgoblins gladiadores e 2 bruxas goblins' },
    ],
  },
];

export interface RolledEncounter {
  terrain: string;
  patamar: Patamar;
  rawD100: number;
  bonus: number;
  total: number;
  isRhandomm: boolean;
  result: string;
}

export function rollRandomEncounter(
  terrainId: string,
  patamar: Patamar
): RolledEncounter {
  const table = ENCOUNTER_TABLES.find((t) => t.id === terrainId) || ENCOUNTER_TABLES[0];
  const rawD100 = Math.floor(Math.random() * 100) + 1;
  const bonus = PATAMAR_ENCOUNTER_BONUS[patamar];
  const total = rawD100 + bonus;

  // Official Rhandomm rule (Ameaças de Arton p. 422): 100 natural + 1 em 1d4!
  if (rawD100 === 100 && Math.floor(Math.random() * 4) + 1 === 1) {
    return {
      terrain: table.name,
      patamar,
      rawD100,
      bonus,
      total,
      isRhandomm: true,
      result:
        '⚡ O RHANDOMM (ND 20)! Um 100 natural convocou a força imprevisível do caos de Arton!',
    };
  }

  const match =
    table.entries.find((e) => total >= e.min && total <= e.max) ||
    table.entries[table.entries.length - 1];

  return {
    terrain: table.name,
    patamar,
    rawD100,
    bonus,
    total,
    isRhandomm: false,
    result: match.text,
  };
}
