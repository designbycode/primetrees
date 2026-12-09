import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Filament\Resources\Testimonials\Pages\ListTestimonials::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/ListTestimonials.php:7
 * @route '/admin/testimonials'
 */
const ListTestimonials = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListTestimonials.url(options),
    method: 'get',
})

ListTestimonials.definition = {
    methods: ["get","head"],
    url: '/admin/testimonials',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Resources\Testimonials\Pages\ListTestimonials::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/ListTestimonials.php:7
 * @route '/admin/testimonials'
 */
ListTestimonials.url = (options?: RouteQueryOptions) => {
    return ListTestimonials.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Resources\Testimonials\Pages\ListTestimonials::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/ListTestimonials.php:7
 * @route '/admin/testimonials'
 */
ListTestimonials.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ListTestimonials.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Resources\Testimonials\Pages\ListTestimonials::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/ListTestimonials.php:7
 * @route '/admin/testimonials'
 */
ListTestimonials.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ListTestimonials.url(options),
    method: 'head',
})
export default ListTestimonials