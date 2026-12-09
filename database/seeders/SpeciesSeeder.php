<?php

namespace Database\Seeders;

use App\Models\Species;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class SpeciesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $speciesNames = [
            'Afrocarpus falcatus',
            'Aloe barberae',
            'Aloe ferox',
            'Aloe masada',
            'Aloe thraskii',
            'Bougainvillea',
            'Brachylaena discolor',
            'Caesalpinia ferrea',
            'Celtis sinensis',
            'Ceratonia siliqua',
            'Chorisa speciosa',
            'Citrus limon Eureka',
            'Combretum kraussii',
            'Cupressus sempervirens Stricta',
            'Ekebergia capensis',
            'Erythrina caffra',
            'Erythrina lysistemon',
            'Ficus natalensis',
            'Ficus rubiginosa',
            'Harpephyllum caffrum',
            'Ilex mitis',
            'Jacaranda mimosifolia',
            'Juniperus chinensis',
            'Lagerstroemia indica',
            'Liquidambar styraciflua',
            'Mangifera peach',
            'Monstera deliciosa',
            'Nuxia floribunda',
            'Olea europaea Frantoio',
            'Olea europaea Mission',
            'Olea europaea subsp africana',
            'Philodendron selloum',
            'Platanus x acerifolia',
            'Plumeria rubra',
            'Populus simonii',
            'Quercus robur',
            'Quercus suber',
            'Sclerocarya birrea',
            'Sideroxylon inerme',
            'Syzygium cordatum',
            'Syzygium guineense',
            'Syzygium paniculatum',
            'Tarchonanthus camphoratus',
            'Trichilia emetica',
            'Vachellia galpinii',
            'Vachellia xanthophloea',
            'Viburnum sinensis',
            'Viburnum tinus',
        ];

        $slugs = [];

        foreach ($speciesNames as $name) {
            $slug = Str::slug($name);
            $slugs[] = $slug;

            Species::updateOrCreate(
                ['slug' => $slug],
                ['name' => $name]
            );
        }

        Species::query()
            ->whereNotIn('slug', $slugs)
            ->doesntHave('trees')
            ->delete();
    }
}
