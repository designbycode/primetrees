<?php

namespace Database\Seeders;

use App\Models\Species;
use App\Models\Tree;
use App\Models\TreeCategory;
use App\Models\TreeStock;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TreeSeeder extends Seeder
{
    public function run(): void
    {
        $trees = [
            [
                'common_name' => 'Outeniqua Yellowwood',
                'botanical_name' => 'Afrocarpus falcatus',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'afrocarpus-falcatus',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['500L' => 20, '1000L' => 13],
            ],
            [
                'common_name' => 'Tree Aloe',
                'botanical_name' => 'Aloe barberae',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'aloe-barberae',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 435, '250L' => 29, '500L' => 18, '1000L' => 34, '2000L' => 2],
            ],
            [
                'common_name' => 'Bitter Aloe',
                'botanical_name' => 'Aloe ferox',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'aloe-ferox',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 265],
            ],
            [
                'common_name' => 'Masada Aloe',
                'botanical_name' => 'Aloe masada',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'aloe-masada',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['250L' => 46],
            ],
            [
                'common_name' => 'Dune Aloe',
                'botanical_name' => 'Aloe thraskii',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'aloe-thraskii',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 17],
            ],
            [
                'common_name' => 'Bougainvillea',
                'botanical_name' => 'Bougainvillea',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'bougainvillea',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['250L' => 144],
            ],
            [
                'common_name' => 'Coastal Silver Oak',
                'botanical_name' => 'Brachylaena discolor',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'brachylaena-discolor',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 43, '250L' => 37],
            ],
            [
                'common_name' => 'Leopard Tree',
                'botanical_name' => 'Caesalpinia ferrea',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'caesalpinia-ferrea',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['250L' => 87],
            ],
            [
                'common_name' => 'Chinese Hackberry',
                'botanical_name' => 'Celtis sinensis',
                'category_slug' => 'deciduous-trees',
                'species_slug' => 'celtis-sinensis',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['250L' => 51, '500L' => 26, '1000L' => 17],
            ],
            [
                'common_name' => 'Carob Tree',
                'botanical_name' => 'Ceratonia siliqua',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'ceratonia-siliqua',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['1000L' => 7],
            ],
            [
                'common_name' => 'Silk Floss Tree',
                'botanical_name' => 'Chorisa speciosa',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'chorisa-speciosa',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['1000L' => 3],
            ],
            [
                'common_name' => 'Eureka Lemon',
                'botanical_name' => 'Citrus limon Eureka',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'citrus-limon-eureka',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['250L' => 43],
            ],
            [
                'common_name' => 'Forest Bushwillow',
                'botanical_name' => 'Combretum kraussii',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'combretum-kraussii',
                'is_indigenous' => true,
                'is_evergreen' => false,
                'stock' => ['250L' => 89],
            ],
            [
                'common_name' => 'Italian Cypress',
                'botanical_name' => 'Cupressus sempervirens Stricta',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'cupressus-sempervirens-stricta',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['500L' => 4],
            ],
            [
                'common_name' => 'Cape Ash',
                'botanical_name' => 'Ekebergia capensis',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'ekebergia-capensis',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 71],
            ],
            [
                'common_name' => 'Coast Coral Tree',
                'botanical_name' => 'Erythrina caffra',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'erythrina-caffra',
                'is_indigenous' => true,
                'is_evergreen' => false,
                'stock' => ['100L' => 106, '250L' => 38, '500L' => 32, '1000L' => 60, '2000L' => 86],
            ],
            [
                'common_name' => 'Sacred Coral Tree',
                'botanical_name' => 'Erythrina lysistemon',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'erythrina-lysistemon',
                'is_indigenous' => true,
                'is_evergreen' => false,
                'stock' => ['500L' => 85, '1000L' => 74],
            ],
            [
                'common_name' => 'Natal Fig',
                'botanical_name' => 'Ficus natalensis',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'ficus-natalensis',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 17, '250L' => 63, '500L' => 19, '1000L' => 5],
            ],
            [
                'common_name' => 'Port Jackson Fig',
                'botanical_name' => 'Ficus rubiginosa',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'ficus-rubiginosa',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['250L' => 75, '500L' => 66, '1000L' => 15, '2000L' => 11],
            ],
            [
                'common_name' => 'Wild Plum',
                'botanical_name' => 'Harpephyllum caffrum',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'harpephyllum-caffrum',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['250L' => 28, '1000L' => 17],
            ],
            [
                'common_name' => 'Cape Holly',
                'botanical_name' => 'Ilex mitis',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'ilex-mitis',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['250L' => 24],
            ],
            [
                'common_name' => 'Jacaranda',
                'botanical_name' => 'Jacaranda mimosifolia',
                'category_slug' => 'flowering-trees',
                'species_slug' => 'jacaranda-mimosifolia',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['500L' => 40],
            ],
            [
                'common_name' => 'Chinese Juniper',
                'botanical_name' => 'Juniperus chinensis',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'juniperus-chinensis',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['100L' => 238, '250L' => 24],
            ],
            [
                'common_name' => 'Crape Myrtle',
                'botanical_name' => 'Lagerstroemia indica',
                'category_slug' => 'flowering-trees',
                'species_slug' => 'lagerstroemia-indica',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['250L' => 29, '2000L' => 3],
            ],
            [
                'common_name' => 'Sweetgum',
                'botanical_name' => 'Liquidambar styraciflua',
                'category_slug' => 'deciduous-trees',
                'species_slug' => 'liquidambar-styraciflua',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['500L' => 79],
            ],
            [
                'common_name' => 'Peach Mango',
                'botanical_name' => 'Mangifera peach',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'mangifera-peach',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['500L' => 77],
            ],
            [
                'common_name' => 'Delicious Monster',
                'botanical_name' => 'Monstera deliciosa',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'monstera-deliciosa',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['100L' => 57],
            ],
            [
                'common_name' => 'Forest Elder',
                'botanical_name' => 'Nuxia floribunda',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'nuxia-floribunda',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['250L' => 217],
            ],
            [
                'common_name' => 'Frantoio Olive',
                'botanical_name' => 'Olea europaea Frantoio',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'olea-europaea-frantoio',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['100L' => 91, '250L' => 47, '500L' => 25],
            ],
            [
                'common_name' => 'Mission Olive',
                'botanical_name' => 'Olea europaea Mission',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'olea-europaea-mission',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['100L' => 17, '250L' => 34],
            ],
            [
                'common_name' => 'Wild Olive',
                'botanical_name' => 'Olea europaea subsp africana',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'olea-europaea-subsp-africana',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 346, '250L' => 142, '500L' => 92, '1000L' => 66],
            ],
            [
                'common_name' => 'Tree Philodendron',
                'botanical_name' => 'Philodendron selloum',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'philodendron-selloum',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['100L' => 46],
            ],
            [
                'common_name' => 'London Plane',
                'botanical_name' => 'Platanus x acerifolia',
                'category_slug' => 'deciduous-trees',
                'species_slug' => 'platanus-x-acerifolia',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['250L' => 79, '500L' => 50, '1000L' => 13],
            ],
            [
                'common_name' => 'Frangipani',
                'botanical_name' => 'Plumeria rubra',
                'category_slug' => 'flowering-trees',
                'species_slug' => 'plumeria-rubra',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['100L' => 44, '250L' => 49],
            ],
            [
                'common_name' => 'Simon Poplar',
                'botanical_name' => 'Populus simonii',
                'category_slug' => 'deciduous-trees',
                'species_slug' => 'populus-simonii',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['100L' => 80, '200L' => 22, '250L' => 25, '500L' => 69],
            ],
            [
                'common_name' => 'English Oak',
                'botanical_name' => 'Quercus robur',
                'category_slug' => 'deciduous-trees',
                'species_slug' => 'quercus-robur',
                'is_indigenous' => false,
                'is_evergreen' => false,
                'stock' => ['1000L' => 20],
            ],
            [
                'common_name' => 'Cork Oak',
                'botanical_name' => 'Quercus suber',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'quercus-suber',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['500L' => 52, '1000L' => 22],
            ],
            [
                'common_name' => 'Marula',
                'botanical_name' => 'Sclerocarya birrea',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'sclerocarya-birrea',
                'is_indigenous' => true,
                'is_evergreen' => false,
                'stock' => ['100L' => 6],
            ],
            [
                'common_name' => 'White Milkwood',
                'botanical_name' => 'Sideroxylon inerme',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'sideroxylon-inerme',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 100, '500L' => 27, '1000L' => 21],
            ],
            [
                'common_name' => 'Waterberry',
                'botanical_name' => 'Syzygium cordatum',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'syzygium-cordatum',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['250L' => 80, '1000L' => 30],
            ],
            [
                'common_name' => 'Water Pear',
                'botanical_name' => 'Syzygium guineense',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'syzygium-guineense',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['250L' => 114],
            ],
            [
                'common_name' => 'Water Pear (Exotic)',
                'botanical_name' => 'Syzygium paniculatum',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'syzygium-paniculatum',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['100L' => 73],
            ],
            [
                'common_name' => 'Camphor Bush',
                'botanical_name' => 'Tarchonanthus camphoratus',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'tarchonanthus-camphoratus',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['100L' => 13],
            ],
            [
                'common_name' => 'Natal Mahogany',
                'botanical_name' => 'Trichilia emetica',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'trichilia-emetica',
                'is_indigenous' => true,
                'is_evergreen' => true,
                'stock' => ['250L' => 63, '500L' => 29, '1000L' => 25],
            ],
            [
                'common_name' => 'Monkey Thorn',
                'botanical_name' => 'Vachellia galpinii',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'vachellia-galpinii',
                'is_indigenous' => true,
                'is_evergreen' => false,
                'stock' => ['250L' => 32],
            ],
            [
                'common_name' => 'Fever Tree',
                'botanical_name' => 'Vachellia xanthophloea',
                'category_slug' => 'indigenous-trees',
                'species_slug' => 'vachellia-xanthophloea',
                'is_indigenous' => true,
                'is_evergreen' => false,
                'stock' => ['500L' => 60],
            ],
            [
                'common_name' => 'Laurustinus (Chinese)',
                'botanical_name' => 'Viburnum sinensis',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'viburnum-sinensis',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['100L' => 51, '250L' => 41, '500L' => 11],
            ],
            [
                'common_name' => 'Laurustinus',
                'botanical_name' => 'Viburnum tinus',
                'category_slug' => 'exotic-trees',
                'species_slug' => 'viburnum-tinus',
                'is_indigenous' => false,
                'is_evergreen' => true,
                'stock' => ['100L' => 58],
            ],
        ];

        $pricesMap = [
            '100L' => 950.00,
            '200L' => 1800.00,
            '250L' => 2250.00,
            '500L' => 4500.00,
            '1000L' => 9500.00,
            '2000L' => 19500.00,
        ];

        $treeSlugs = [];

        $treeContent = [
            'outeniqua-yellowwood' => [
                'description' => 'A tall, long-lived indigenous evergreen conifer with a straight trunk and a dense, rounded crown of dark-green, lance-shaped leaves. It works well in large gardens, avenues, and commercial estates, handling coastal wind and moderate frost once settled. Non-invasive roots and year-round shade make it a dependable heritage specimen.',
                'fun_fact' => 'The Real Yellowwood family is South Africa’s national tree, and ancient Outeniqua Yellowwoods can live for over 600 years.',
            ],
            'tree-aloe' => [
                'description' => 'South Africa’s tallest tree aloe, branching with age into an upright canopy topped by rosettes of fleshy, recurved green leaves. In winter, spikes of rose-pink and apricot flowers bring colour when most other trees are dormant. Suited to water-wise gardens, rockeries, and sunny courtyards with well-drained soil.',
                'fun_fact' => 'Despite its tree-like trunk, Aloe barberae is a giant succulent that stores water to survive long dry summers.',
            ],
            'bitter-aloe' => [
                'description' => 'A sturdy, single-stemmed indigenous succulent tree with broad, spiny blue-green rosettes and tall spikes of orange-red flowers through winter. It grows well in full sun, poor rocky soils, and coastal air with minimal watering once established. Useful for dry slopes, feature borders, and low-maintenance indigenous plantings.',
                'fun_fact' => 'Aloe ferox has been harvested for centuries for its soothing sap, and its winter nectar feeds sunbirds.',
            ],
            'masada-aloe' => [
                'description' => 'A compact evergreen aloe specimen with symmetrical foliage rosettes and a clean upright form. Best planted in sunny, free-draining positions, it fits neatly into gravel gardens, paved courtyards, and mixed succulent beds. Low water needs make it reliable in dry landscapes.',
                'fun_fact' => 'Its thick, waxy leaves reflect strong summer sun and hold moisture through extended dry spells.',
            ],
            'dune-aloe' => [
                'description' => 'A coastal-adapted aloe forming a sturdy trunk crowned with arching, pale-green leaves and yellow-orange winter flower spikes. Naturally suited to sandy soils, sea spray, and strong coastal winds, it grows reliably in beachfront gardens and dune plantings. Requires very little water once rooted.',
                'fun_fact' => 'Aloe thraskii keeps its dried lower leaves as an insulating skirt around the trunk to protect against coastal wind and heat.',
            ],
            'bougainvillea' => [
                'description' => 'A sun-loving ornamental specimen trained as a neat standard or feature plant, producing bright flushes of papery bracts through the warmer months. It prefers hot, sheltered positions with well-drained soil and responds well to light pruning for denser flowering. Suited to sunny patios, courtyards, and poolside planters.',
                'fun_fact' => 'The colourful parts of Bougainvillea are actually thin modified leaves called bracts surrounding small white flowers.',
            ],
            'coastal-silver-oak' => [
                'description' => 'A tough indigenous evergreen windbreak tree with leathery dark-green leaves and silvery-white undersides. Tolerant of salt spray, sandy soils, and strong coastal winds, it forms a dense protective screen or multi-stemmed specimen. Creamy autumn flower heads attract bees and butterflies.',
                'fun_fact' => 'Brachylaena discolor is widely used on exposed beachfront properties because salt spray rarely burns its leaves.',
            ],
            'leopard-tree' => [
                'description' => 'A semi-deciduous shade tree with smooth, mottled bark and fine, fern-like foliage that casts light shade without starving lawns underneath. Yellow spring blossoms are followed by woody pods, and its compact root system works well near paving and driveways. Prefers warm, sunny sites with moderate water.',
                'fun_fact' => 'The Leopard Tree gets its name from its flaking bark, which reveals patterns of cream, grey, and bronze.',
            ],
            'chinese-hackberry' => [
                'description' => 'A hardy, fast-establishing deciduous shade tree with a rounded crown of serrated mid-green leaves that turn yellow in autumn. Commonly planted along street avenues, car parks, and commercial sites, it handles urban heat, wind, and varied soils well. Smooth grey bark gives clean winter structure.',
                'fun_fact' => 'Its small autumn berries are a regular food source for garden birds like bulbuls and starlings.',
            ],
            'carob-tree' => [
                'description' => 'A drought-hardy Mediterranean evergreen with glossy dark-green compound leaves and a wide, shade-casting canopy. It grows well in deep, well-drained soils and hot, dry summers, needing little irrigation once settled. Useful for large lawns, rural estates, and water-wise avenues.',
                'fun_fact' => 'Carob seeds are so consistent in weight that they were once used to weigh diamonds, giving us the word "carat".',
            ],
            'silk-floss-tree' => [
                'description' => 'A fast-growing ornamental tree with a green, bottle-shaped trunk studded with conical spines and a spreading canopy of palmate leaves. In late summer and autumn, it produces large pink-and-cream flowers. Best planted in spacious, frost-free gardens with full sun.',
                'fun_fact' => 'Its large seed pods hold a fluffy, water-resistant fibre that was historically used to stuff life jackets and pillows.',
            ],
            'eureka-lemon' => [
                'description' => 'A productive evergreen citrus tree with fragrant white blossoms, glossy deep-green leaves, and heavy crops of thin-skinned yellow lemons. It thrives in sunny, wind-sheltered spots with fertile, well-drained soil and regular summer watering. Works well in kitchen gardens, courtyards, and large containers.',
                'fun_fact' => 'Eureka lemons often carry fragrant flowers and ripe yellow fruit on the same branch at the same time.',
            ],
            'forest-bushwillow' => [
                'description' => 'An indigenous evergreen-to-semi-deciduous shade tree with glossy green leaves that turn copper and burgundy in cool winters. Its non-aggressive root system and neat rounded crown suit residential gardens, walkways, and parks. Four-winged seed pods follow summer flowering.',
                'fun_fact' => 'Its four-winged seed pods turn russet-brown in autumn and stay on the branches long after flowering.',
            ],
            'italian-cypress' => [
                'description' => 'A narrow, columnar evergreen conifer with dense, aromatic dark-green foliage for formal and Mediterranean-style landscapes. Very drought-tolerant once established, it prefers full sun and well-drained soils. Commonly planted to frame entrances, line driveways, and anchor symmetrical layouts.',
                'fun_fact' => 'Italian Cypresses can grow over 15 metres tall while naturally staying less than 2 metres wide.',
            ],
            'cape-ash' => [
                'description' => 'A fast-growing indigenous evergreen shade tree with a dense crown of glossy compound leaves and smooth pale-grey bark. Small greenish-white spring flowers are followed by red berries that draw fruit-eating birds. Suited to large lawns, parks, and estate avenues in frost-free or light-frost areas.',
                'fun_fact' => 'Ekebergia capensis was named after Captain Carl Gustaf Ekeberg, who sent specimens to Sweden in the 1700s.',
            ],
            'coast-coral-tree' => [
                'description' => 'An indigenous deciduous tree that drops its leaves in winter before producing scarlet-orange flower clusters on bare branches in late winter and spring. Its spreading canopy gives good summer shade, while the nectar-rich blooms draw sunbirds, weavers, and bees. Suited to large gardens, parks, and open estates.',
                'fun_fact' => 'In South African tradition, Coral Trees are often planted on the graves of chiefs as a mark of respect.',
            ],
            'sacred-coral-tree' => [
                'description' => 'A compact, drought-tolerant indigenous deciduous tree known for upright red flower spikes in late winter and characterful branching. Growing best in full sun and well-drained soils, it handles dry winters and light frost while adding strong seasonal colour. Works well as a standalone lawn specimen.',
                'fun_fact' => 'Its bright red "lucky bean" seeds were traditionally strung into necklaces, though they are toxic if swallowed.',
            ],
            'natal-fig' => [
                'description' => 'A fast-growing indigenous evergreen fig forming a wide, dense canopy of glossy dark-green leaves. It casts deep shade over large lawns and public spaces and produces small figs that feed birds and wildlife. Because of its vigorous roots, plant it well away from foundations and underground pipes.',
                'fun_fact' => 'Each fig species relies on its own tiny, specialised fig wasp for pollination; without it, the tree cannot set viable seed.',
            ],
            'port-jackson-fig' => [
                'description' => 'A hardy, wind- and drought-tolerant evergreen fig with glossy dark-green leaves and warm rusty-brown undersides. Its dense, spreading canopy makes it a reliable shade and shelter tree for coastal sites, parks, and commercial estates. Best planted in open ground with room for its root spread.',
                'fun_fact' => 'Despite its common name, this fig is a well-behaved specimen tree and is unrelated to the invasive Port Jackson Willow.',
            ],
            'wild-plum' => [
                'description' => 'A versatile indigenous evergreen shade tree featuring glossy dark-green foliage with occasional bright red older leaves. It forms a balanced crown with a non-aggressive root system, making it popular for street avenues, estates, and medium-to-large gardens. Tart red plum-like fruits appear in autumn.',
                'fun_fact' => 'Harpephyllum caffrum produces tart red fruits eaten by louries, mousebirds, and jam-makers.',
            ],
            'cape-holly' => [
                'description' => 'A water-wise indigenous evergreen tree with neat, glossy foliage, smooth pale-grey bark, and a rounded crown. Naturally found near streams, it also adapts well to ordinary garden soils in sun or partial shade. Bright red autumn berries attract flocks of garden birds.',
                'fun_fact' => 'Ilex mitis is the only native holly species found in South Africa.',
            ],
            'jacaranda' => [
                'description' => 'A well-known deciduous avenue tree with airy, fern-like foliage and a late-spring canopy of violet-blue trumpet flowers. Forming a wide, graceful umbrella, it gives dappled summer shade and drops its blossoms to form a purple carpet below. Suited to spacious lawns, avenues, and warm, sunny sites.',
                'fun_fact' => 'In South African university towns, students say that if a Jacaranda flower falls on your head during exam season, you will pass your exams.',
            ],
            'chinese-juniper' => [
                'description' => 'A hardy evergreen conifer with dense, scale-like foliage that handles wind, coastal air, and regular trimming. It grows reliably in full sun and well-drained soils, making it useful for privacy screens, windbreaks, and formal gardens. Tolerates both heat and cold.',
                'fun_fact' => 'Juniper "berries" are actually tightly fused fleshy cones that take up to two years to mature.',
            ],
            'crape-myrtle' => [
                'description' => 'A compact deciduous ornamental tree producing weeks of crinkled summer flowers in pink, white, crimson, or mauve, followed by orange-red autumn foliage. Non-invasive roots and a manageable mature size suit smaller gardens, courtyards, and street verges. Smooth, flaking cinnamon bark adds winter interest.',
                'fun_fact' => 'Crape Myrtle bark peels away in smooth patches each year, leaving a mottled trunk through winter.',
            ],
            'sweetgum' => [
                'description' => 'A symmetrical deciduous shade tree with star-shaped leaves that turn crimson, amber, and deep purple in autumn. It grows into a tall, upright specimen with corky twigs and a neat habit. Good for cool-winter avenues, large lawns, and estate driveways.',
                'fun_fact' => 'Crisp autumn nights bring out Sweetgum’s richest leaf colours, sometimes turning a single tree five shades at once.',
            ],
            'peach-mango' => [
                'description' => 'An evergreen fruiting tree with a dense, rounded canopy of long, leathery leaves and coppery-pink new growth. It prefers warm, frost-free, sunny positions with deep, well-drained soil. Valued both for garden shade and sweet, fibreless summer fruit.',
                'fun_fact' => 'Mango trees belong to the same botanical family (Anacardiaceae) as cashews, pistachios, and South Africa’s indigenous Marula.',
            ],
            'delicious-monster' => [
                'description' => 'A bold evergreen foliage plant known for its large, glossy, deeply perforated heart-shaped leaves. It grows best in shaded, frost-free courtyards, under tall trees, and in sheltered patio planters with rich, well-drained soil. Adds lush texture to shaded garden beds.',
                'fun_fact' => 'The natural splits in Monstera leaves, called fenestrations, let heavy rain and wind pass through without tearing the leaf.',
            ],
            'forest-elder' => [
                'description' => 'A fast-growing indigenous evergreen-to-semi-deciduous tree with soft, light-green leaves and fissured pale bark. In mid-winter it produces dense, scented panicles of tiny white flowers that brighten the dormant garden. Hardy, adaptable, and suited to gardens, parks, and wildlife corridors.',
                'fun_fact' => 'Nuxia floribunda blooms in the middle of winter, drawing honeybees and sunbirds when few other trees are flowering.',
            ],
            'frantoio-olive' => [
                'description' => 'A classic Tuscan olive cultivar valued for silvery-grey evergreen foliage, sculptural branching, and reliable yields of oil fruit. Very drought- and wind-tolerant once established, it prefers full sun and stony, free-draining soils. Suited to estates, avenues, and water-wise gardens.',
                'fun_fact' => 'Frantoio olives favour cool winters and hot, dry summers, making them one of the most widely planted olive varieties worldwide.',
            ],
            'mission-olive' => [
                'description' => 'A hardy, long-lived evergreen olive cultivar with a dense silvery-green canopy, strong wind resistance, and dual-purpose table and oil fruit. It handles poor, rocky soils and dry summers with little water while developing a gnarled trunk over time. Works well in rows, windbreaks, and large pots.',
                'fun_fact' => 'Olive trees can live for centuries in rocky, low-water soils and handle strong summer winds.',
            ],
            'wild-olive' => [
                'description' => 'A tough, water-wise South African indigenous evergreen with grey-green leaves, silvery undersides, and a rugged trunk as it matures. Hardy enough to handle frost, drought, wind, and poor soils, it works as a courtyard specimen, informal screen, or street tree. Small dark fruits feed birds in autumn.',
                'fun_fact' => 'Wild Olive wood is so dense and fine-grained that it sinks in water and is sought after by woodturners.',
            ],
            'tree-philodendron' => [
                'description' => 'A compact evergreen foliage plant with large, deeply lobed glossy green leaves forming a bold rosette on a sturdy trunk. It grows well in filtered shade or morning sun in sheltered courtyards, poolside beds, and large containers. Requires minimal upkeep.',
                'fun_fact' => 'As a tree philodendron matures, its lower leaves drop off and leave distinctive eye-shaped scars along the trunk.',
            ],
            'london-plane' => [
                'description' => 'A broad-canopied deciduous avenue tree known for large maple-like leaves, cooling summer shade, and mottled flaking bark. Very tolerant of compacted urban soils, air pollution, and hard pruning, it is a standard choice for boulevards and civic parks. Leaves turn golden-brown in autumn.',
                'fun_fact' => 'London Planes shed their outer bark in puzzle-like patches, which helps the tree shed urban dust and soot.',
            ],
            'frangipani' => [
                'description' => 'A deciduous patio and courtyard tree with thick, architectural branches, paddle-shaped leaves, and clusters of fragrant summer flowers. It prefers hot, sunny, frost-free spots with sharp drainage and handles dry spells easily. Suited to poolside beds, warm walls, and oversized planters.',
                'fun_fact' => 'Frangipani flowers produce no nectar; they attract night-flying moths to pollinate them with their strong evening scent.',
            ],
            'simon-poplar' => [
                'description' => 'A fast-growing, upright deciduous tree with a neat oval crown of bright green leaves that turn yellow in autumn. Useful for quick windbreak protection, boundary screening, and farm avenues, it grows well in full sun and handles cold winters and wind. Best planted in open ground away from drains.',
                'fun_fact' => 'Poplar leaves flutter in the slightest breeze because their leaf stalks are flattened sideways rather than round.',
            ],
            'english-oak' => [
                'description' => 'A long-lived deciduous heritage tree forming a wide, spreading dome of deeply lobed green leaves and furrowed bark. It thrives in deep, fertile soils with cool winters and gives dense summer shade for driveways, parks, and rural estates. Acorns and russet autumn foliage add seasonal character.',
                'fun_fact' => 'A single mature English Oak can support hundreds of insect, bird, and lichen species.',
            ],
            'cork-oak' => [
                'description' => 'A rugged, drought-hardy evergreen oak with a rounded canopy of small leathery leaves and thick, deeply furrowed cork bark. More heat- and drought-tolerant than deciduous oaks, it handles dry summers, stony soils, and exposed sites well. Gives year-round shade with a Mediterranean feel.',
                'fun_fact' => 'The thick cork bark of Quercus suber is naturally fire-resistant and can be harvested every 9 to 12 years without harming the tree.',
            ],
            'marula' => [
                'description' => 'An African deciduous shade tree with a wide, rounded crown of compound leaves and mottled silvery-grey bark. Fast-growing in warm, frost-free climates with well-drained soil, it gives broad summer shade for large lawns and open landscapes. Drought-tolerant once established.',
                'fun_fact' => 'Marula trees have separate male and female trees, and only the female trees bear the vitamin-C-rich fruit.',
            ],
            'white-milkwood' => [
                'description' => 'A protected, ultra-hardy indigenous evergreen with dense, dark-green leathery leaves and a gnarled, wind-sculpted canopy. Built for coastal salt spray, sandy soils, and strong winds, it is a reliable coastal shade and shelter tree. Small dark berries feed birds, and its dense crown offers year-round privacy.',
                'fun_fact' => 'South Africa’s famous "Treaty Tree" in Woodstock and the Post Office Tree in Mossel Bay are both ancient White Milkwoods.',
            ],
            'waterberry' => [
                'description' => 'A lush indigenous evergreen tree with glossy blue-green foliage, creamy puff-ball flowers in spring, and dark purple berries that attract birdlife. Naturally found near water, it also adapts to garden soils with moderate moisture and forms a neat shade crown. Coppery new growth adds subtle colour.',
                'fun_fact' => 'In the wild, Syzygium cordatum grows along streams and wetlands, often indicating underground water.',
            ],
            'water-pear' => [
                'description' => 'An indigenous evergreen shade tree with smooth pale bark, slender glossy leaves, and fragrant white spring blossoms. Young leaves emerge in soft pink and bronze flushes before maturing into deep green, giving the canopy a layered look. Suited to medium-to-large gardens, parks, and bird-friendly plantings.',
                'fun_fact' => 'Young Water Pear leaves open in soft pink and bronze tones before turning deep glossy green.',
            ],
            'water-pear-exotic' => [
                'description' => 'A neat, fast-growing evergreen screening and topiary tree with dense, glossy foliage and bright reddish-pink new growth. It clips cleanly for formal hedges, pleached avenues, or shaped cones, while also growing naturally into an attractive small shade tree. Tolerates sun or light shade.',
                'fun_fact' => 'Its bright magenta-red flush of new leaves makes it a popular evergreen hedging and specimen tree for year-round colour.',
            ],
            'camphor-bush' => [
                'description' => 'A tough, water-wise indigenous evergreen shrub-tree with silvery-grey aromatic leaves and soft, cream-coloured flower heads in autumn. Handles poor soils, coastal salt air, drought, and strong wind, making it practical for low-maintenance screens, windbreaks, and naturalised landscapes.',
                'fun_fact' => 'Crushing a Camphor Bush leaf releases a fresh camphor scent once used as a natural insect repellent.',
            ],
            'natal-mahogany' => [
                'description' => 'A broad-canopied indigenous evergreen shade tree with dark glossy compound leaves and a neat, rounded shape. Growing best in warm, frost-free gardens with well-drained soil, it gives cool, dense shade over patios, lawns, and courtyards. Non-invasive roots suit sites near paving.',
                'fun_fact' => 'Its seeds contain a creamy oil traditionally used across southern Africa for skin care and soap-making.',
            ],
            'monkey-thorn' => [
                'description' => 'A fast-growing, drought-hardy indigenous acacia with a high, flat-topped canopy and fine, feathery foliage. It casts light, dappled shade that lets lawns and underplantings grow beneath it, while creamy spring flower spikes draw bees and butterflies. Suited to large estates and dry sites.',
                'fun_fact' => 'Its airy, feathery leaves let enough sunlight through for grass to keep growing underneath.',
            ],
            'fever-tree' => [
                'description' => 'An indigenous semi-deciduous tree easily recognised by its smooth, powdery lime-yellow bark and delicate, airy crown. Fast-growing in sunny spots, it produces fragrant yellow pom-pom flowers in spring and casts light, filtered shade. Works well for estate entrances, water features, and large lawns.',
                'fun_fact' => 'Early travellers mistakenly blamed the tree for malaria because it grew in swampy ground where mosquitoes bred; its bark was actually used to treat fevers.',
            ],
            'laurustinus-chinese' => [
                'description' => 'A neat, dense evergreen specimen or small tree with bold, glossy dark-green leaves that clips cleanly for formal courtyards and borders. Reliable in full sun or partial shade, it handles wind and urban conditions while keeping lush year-round foliage. Small white flowers appear in spring.',
                'fun_fact' => 'Viburnum sinensis holds its glossy leaves all year and works equally well clipped or left in a natural multi-stemmed form.',
            ],
            'laurustinus' => [
                'description' => 'A dependable, wind-tolerant Mediterranean evergreen with dark, leathery foliage and flat-topped clusters of pinkish-white flowers through winter and early spring. Tough enough for coastal breezes, dry summers, and partial shade, it works as a compact specimen, tall screen, or courtyard anchor.',
                'fun_fact' => 'The metallic-blue berries that follow winter flowering are a late-season favourite for garden birds.',
            ],
        ];

        $categoriesBySlug = TreeCategory::query()->pluck('id', 'slug');
        $floweringKeywords = [
            'aloe',
            'bauhinia',
            'bougainvillea',
            'brachychiton',
            'calodendrum',
            'cassia',
            'dais',
            'delonix',
            'erythrina',
            'jacaranda',
            'lagerstroemia',
            'magnolia',
            'nuxia',
            'plumeria',
            'schotia',
            'spathodea',
            'strelitzia',
            'tabebuia',
            'tecoma',
            'virgilia',
        ];

        foreach ($trees as $treeData) {
            $category = TreeCategory::where('slug', $treeData['category_slug'])->first();
            $species = Species::where('slug', $treeData['species_slug'])->first();

            if (! $category) {
                continue;
            }

            $slug = Str::slug($treeData['common_name']);
            $treeSlugs[] = $slug;
            $content = $treeContent[$slug] ?? [];

            $tree = Tree::updateOrCreate(
                ['slug' => $slug],
                [
                    'species_id' => $species?->id,
                    'common_name' => $treeData['common_name'],
                    'botanical_name' => $treeData['botanical_name'],
                    'slug' => $slug,
                    'description' => $content['description'] ?? null,
                    'fun_fact' => $content['fun_fact'] ?? null,
                    'is_indigenous' => $treeData['is_indigenous'],
                    'is_evergreen' => $treeData['is_evergreen'],
                    'is_active' => true,
                ]
            );

            $categorySlugs = [
                $treeData['category_slug'],
                $treeData['is_indigenous'] ? 'indigenous-trees' : 'exotic-trees',
                $treeData['is_evergreen'] ? 'evergreen-trees' : 'deciduous-trees',
            ];

            $searchableName = strtolower($treeData['common_name'].' '.$treeData['botanical_name']);
            foreach ($floweringKeywords as $keyword) {
                if (str_contains($searchableName, $keyword)) {
                    $categorySlugs[] = 'flowering-trees';
                    break;
                }
            }

            $categoryIds = collect($categorySlugs)
                ->unique()
                ->map(fn (string $catSlug): ?int => $categoriesBySlug->get($catSlug))
                ->filter()
                ->values()
                ->all();

            $tree->categories()->sync($categoryIds);

            $sizes = array_keys($treeData['stock']);

            TreeStock::query()
                ->where('tree_id', $tree->id)
                ->whereNotIn('container_size', $sizes)
                ->delete();

            foreach ($treeData['stock'] as $size => $quantity) {
                $price = $pricesMap[$size] ?? 2000.00;
                TreeStock::updateOrCreate(
                    [
                        'tree_id' => $tree->id,
                        'container_size' => $size,
                    ],
                    [
                        'quantity' => $quantity,
                        'price' => $price,
                        'is_available' => $quantity > 0,
                    ]
                );
            }
        }

        Tree::query()->whereNotIn('slug', $treeSlugs)->delete();
        Species::query()->whereNotIn('slug', collect($trees)->pluck('species_slug')->all())->delete();
    }
}
