import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \App\Filament\Resources\Testimonials\Pages\EditTestimonial::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/EditTestimonial.php:7
 * @route '/admin/testimonials/{record}/edit'
 */
const EditTestimonial = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: EditTestimonial.url(args, options),
    method: 'get',
})

EditTestimonial.definition = {
    methods: ["get","head"],
    url: '/admin/testimonials/{record}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Resources\Testimonials\Pages\EditTestimonial::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/EditTestimonial.php:7
 * @route '/admin/testimonials/{record}/edit'
 */
EditTestimonial.url = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { record: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    record: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        record: args.record,
                }

    return EditTestimonial.definition.url
            .replace('{record}', parsedArgs.record.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Filament\Resources\Testimonials\Pages\EditTestimonial::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/EditTestimonial.php:7
 * @route '/admin/testimonials/{record}/edit'
 */
EditTestimonial.get = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: EditTestimonial.url(args, options),
    method: 'get',
})
/**
* @see \App\Filament\Resources\Testimonials\Pages\EditTestimonial::__invoke
 * @see app/Filament/Resources/Testimonials/Pages/EditTestimonial.php:7
 * @route '/admin/testimonials/{record}/edit'
 */
EditTestimonial.head = (args: { record: string | number } | [record: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: EditTestimonial.url(args, options),
    method: 'head',
})
export default EditTestimonial