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

            $tree = Tree::updateOrCreate(
                ['slug' => $slug],
                [
                    'species_id' => $species?->id,
                    'common_name' => $treeData['common_name'],
                    'botanical_name' => $treeData['botanical_name'],
                    'slug' => $slug,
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
