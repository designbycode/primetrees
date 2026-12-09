import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Filament\Resources\Testimonials\Pages\CreateTestimonial::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/CreateTestimonial.php:7
 * @route '/admin/testimonials/create'
 */
const CreateTestimonial = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: CreateTestimonial.url(options),
    method: 'get',
})

CreateTestimonial.definition = {
    methods: ["get","head"],
    url: '/admin/testimonials/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Resources\Testimonials\Pages\CreateTestimonial::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/CreateTestimonial.php:7
 * @route '/admin/testimonials/create'
 */
CreateTestimonial.url = (options?: RouteQueryOptions) => {
    return CreateTestimonial.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Resources\Testimonials\Pages\CreateTestimonial::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/CreateTestimonial.php:7
 * @route '/admin/testimonials/create'
 */
CreateTestimonial.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: CreateTestimonial.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Resources\Testimonials\Pages\CreateTestimonial::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/CreateTestimonial.php:7
 * @route '/admin/testimonials/create'
 */
CreateTestimonial.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: CreateTestimonial.url(options),
    method: 'head',
})
export default CreateTestimonial