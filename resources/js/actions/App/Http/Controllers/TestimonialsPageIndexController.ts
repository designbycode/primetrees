import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
 * @see app/Http/Controllers/TestimonialsPageIndexController.php:13
 * @route '/testimonials'
 */
const TestimonialsPageIndexController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: TestimonialsPageIndexController.url(options),
    method: 'get',
})

TestimonialsPageIndexController.definition = {
    methods: ["get","head"],
    url: '/testimonials',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
 * @see app/Http/Controllers/TestimonialsPageIndexController.php:13
 * @route '/testimonials'
 */
TestimonialsPageIndexController.url = (options?: RouteQueryOptions) => {
    return TestimonialsPageIndexController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
 * @see app/Http/Controllers/TestimonialsPageIndexController.php:13
 * @route '/testimonials'
 */
TestimonialsPageIndexController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: TestimonialsPageIndexController.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
 * @see app/Http/Controllers/TestimonialsPageIndexController.php:13
 * @route '/testimonials'
 */
TestimonialsPageIndexController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: TestimonialsPageIndexController.url(options),
    method: 'head',
})
export default TestimonialsPageIndexController