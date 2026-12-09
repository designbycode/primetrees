import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../wayfinder'
/**
* @see \App\Http\Controllers\HomePageIndexController::__invoke
 * @see app/Http/Controllers/HomePageIndexController.php:17
 * @route '/'
 */
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HomePageIndexController::__invoke
 * @see app/Http/Controllers/HomePageIndexController.php:17
 * @route '/'
 */
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HomePageIndexController::__invoke
 * @see app/Http/Controllers/HomePageIndexController.php:17
 * @route '/'
 */
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\HomePageIndexController::__invoke
 * @see app/Http/Controllers/HomePageIndexController.php:17
 * @route '/'
 */
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
 * @see app/Http/Controllers/AboutPageIndexController.php:13
 * @route '/about'
 */
export const about = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: about.url(options),
    method: 'get',
})

about.definition = {
    methods: ["get","head"],
    url: '/about',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
 * @see app/Http/Controllers/AboutPageIndexController.php:13
 * @route '/about'
 */
about.url = (options?: RouteQueryOptions) => {
    return about.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
 * @see app/Http/Controllers/AboutPageIndexController.php:13
 * @route '/about'
 */
about.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: about.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AboutPageIndexController::__invoke
 * @see app/Http/Controllers/AboutPageIndexController.php:13
 * @route '/about'
 */
about.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: about.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TreesPageIndexController::__invoke
 * @see app/Http/Controllers/TreesPageIndexController.php:13
 * @route '/trees'
 */
export const trees = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trees.url(options),
    method: 'get',
})

trees.definition = {
    methods: ["get","head"],
    url: '/trees',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TreesPageIndexController::__invoke
 * @see app/Http/Controllers/TreesPageIndexController.php:13
 * @route '/trees'
 */
trees.url = (options?: RouteQueryOptions) => {
    return trees.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TreesPageIndexController::__invoke
 * @see app/Http/Controllers/TreesPageIndexController.php:13
 * @route '/trees'
 */
trees.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trees.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\TreesPageIndexController::__invoke
 * @see app/Http/Controllers/TreesPageIndexController.php:13
 * @route '/trees'
 */
trees.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trees.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AvailabilityIndexController::__invoke
 * @see app/Http/Controllers/AvailabilityIndexController.php:14
 * @route '/availability-list'
 */
export const availabilityList = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: availabilityList.url(options),
    method: 'get',
})

availabilityList.definition = {
    methods: ["get","head"],
    url: '/availability-list',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AvailabilityIndexController::__invoke
 * @see app/Http/Controllers/AvailabilityIndexController.php:14
 * @route '/availability-list'
 */
availabilityList.url = (options?: RouteQueryOptions) => {
    return availabilityList.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AvailabilityIndexController::__invoke
 * @see app/Http/Controllers/AvailabilityIndexController.php:14
 * @route '/availability-list'
 */
availabilityList.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: availabilityList.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AvailabilityIndexController::__invoke
 * @see app/Http/Controllers/AvailabilityIndexController.php:14
 * @route '/availability-list'
 */
availabilityList.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: availabilityList.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
 * @see app/Http/Controllers/TestimonialsPageIndexController.php:14
 * @route '/testimonials'
 */
export const testimonials = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: testimonials.url(options),
    method: 'get',
})

testimonials.definition = {
    methods: ["get","head"],
    url: '/testimonials',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
 * @see app/Http/Controllers/TestimonialsPageIndexController.php:14
 * @route '/testimonials'
 */
testimonials.url = (options?: RouteQueryOptions) => {
    return testimonials.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
 * @see app/Http/Controllers/TestimonialsPageIndexController.php:14
 * @route '/testimonials'
 */
testimonials.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: testimonials.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\TestimonialsPageIndexController::__invoke
 * @see app/Http/Controllers/TestimonialsPageIndexController.php:14
 * @route '/testimonials'
 */
testimonials.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: testimonials.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\VisitPageIndexController::__invoke
 * @see app/Http/Controllers/VisitPageIndexController.php:13
 * @route '/visit'
 */
export const visit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: visit.url(options),
    method: 'get',
})

visit.definition = {
    methods: ["get","head"],
    url: '/visit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\VisitPageIndexController::__invoke
 * @see app/Http/Controllers/VisitPageIndexController.php:13
 * @route '/visit'
 */
visit.url = (options?: RouteQueryOptions) => {
    return visit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\VisitPageIndexController::__invoke
 * @see app/Http/Controllers/VisitPageIndexController.php:13
 * @route '/visit'
 */
visit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: visit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\VisitPageIndexController::__invoke
 * @see app/Http/Controllers/VisitPageIndexController.php:13
 * @route '/visit'
 */
visit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: visit.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
 * @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
 * @route '/privacy-policy'
 */
export const privacyPolicy = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: privacyPolicy.url(options),
    method: 'get',
})

privacyPolicy.definition = {
    methods: ["get","head"],
    url: '/privacy-policy',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
 * @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
 * @route '/privacy-policy'
 */
privacyPolicy.url = (options?: RouteQueryOptions) => {
    return privacyPolicy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
 * @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
 * @route '/privacy-policy'
 */
privacyPolicy.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: privacyPolicy.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
 * @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
 * @route '/privacy-policy'
 */
privacyPolicy.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: privacyPolicy.url(options),
    method: 'head',
})