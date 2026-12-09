<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $testimonials = [
            [
                'company' => 'Alan Dawson Gardens',
                'author' => 'Alan Dawson',
                'avatar' => '/images/nursery/testimonial-alan-dawson.jpg',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 1,
                'preview_quote' => 'In Prime Trees, we have found an incredible partner that delivers on all levels all the time. The trees we receive on-site are always of an incredible standard and quality.',
                'quote' => 'In striving to give the best landscape service and experience that we at Alan Dawson Gardens can give, it is vital that we align ourselves with good quality nurseries, suppliers and subcontractors. In Prime Trees, we have found an incredible partner that delivers on all levels all the time. The service and personal attention that we receive are simply outstanding. The trees we receive on-site are always of an incredible standard and quality. The full service that we receive from Prime Trees from order to planting and aftercare is commendable.',
            ],
            [
                'company' => 'Paarman Landscapes',
                'author' => 'Clayton Laue',
                'avatar' => '/images/nursery/testimonial-paarman.jpg',
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => 2,
                'preview_quote' => 'Nothing is too much trouble and service delivery is a key component of Bruce’s success. Large trees for reasonable pricing are always a given.',
                'quote' => 'As the owner of Paarman Landscapes, I have built good relationships with suppliers over the past 27 years. Bruce at Prime Trees is no exception. Nothing is too much trouble and service delivery is a key component of Bruce’s success. We have received great stock over the past years and Prime Trees can be proud of the continued quality they produce. I can trust that large trees for reasonable pricing are always a given.',
            ],
            [
                'company' => 'Peninsula Landscaping',
                'author' => 'Que',
                'avatar' => '/images/nursery/testimonial-peninsula.jpg',
                'is_featured' => false,
                'is_active' => true,
                'sort_order' => 3,
                'preview_quote' => null,
                'quote' => 'Peninsula Landscaping has nothing but great experience dealing with Prime Trees. Excellent sales service and advice, including sending photos just to know what we are getting before delivery. They always deliver trees in good standard and perfect condition. Prime Trees are always on time when delivering and they inform us if they cannot make delivery as agreed on. Their prices are very good.',
            ],
            [
                'company' => 'Ross McGill Landscaping & Irrigation',
                'author' => 'Susan Whisken',
                'avatar' => '/images/nursery/testimonial-ross-mcgill.jpg',
                'is_featured' => false,
                'is_active' => true,
                'sort_order' => 4,
                'preview_quote' => null,
                'quote' => 'Prime Trees are always a pleasure to deal with. Friendly service and healthy, well-grown trees. We are confident when we order from them.',
            ],
            [
                'company' => 'VIP Gardens',
                'author' => 'Janet van der Merwe',
                'avatar' => '/images/nursery/testimonial-vip-gardens.jpg',
                'is_featured' => false,
                'is_active' => true,
                'sort_order' => 5,
                'preview_quote' => null,
                'quote' => 'During the past few years we, at VIP Gardens, have been working with Bruce Stewart on quite a few corporate landscaping projects. We can say that we have always been satisfied with your services as well as your high quality and good value for money trees. I strongly recommend your company and am looking forward to working with Prime Trees again in the future.',
            ],
        ];

        foreach ($testimonials as $data) {
            Testimonial::query()->updateOrCreate(
                [
                    'company' => $data['company'],
                    'author' => $data['author'],
                ],
                $data,
            );
        }
    }
}
