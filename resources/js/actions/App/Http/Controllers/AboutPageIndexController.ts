import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
 * @see app/Http/Controllers/AboutPageIndexController.php:13
 * @route '/about'
 */
const AboutPageIndexController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: AboutPageIndexController.url(options),
    method: 'get',
})

AboutPageIndexController.definition = {
    methods: ["get","head"],
    url: '/about',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
 * @see app/Http/Controllers/AboutPageIndexController.php:13
 * @route '/about'
 */
AboutPageIndexController.url = (options?: RouteQueryOptions) => {
    return AboutPageIndexController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
 * @see app/Http/Controllers/AboutPageIndexController.php:13
 * @route '/about'
 */
AboutPageIndexController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: AboutPageIndexController.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
 * @see app/Http/Controllers/AboutPageIndexController.php:13
 * @route '/about'
 */
AboutPageIndexController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: AboutPageIndexController.url(options),
    method: 'head',
})
export default AboutPageIndexController