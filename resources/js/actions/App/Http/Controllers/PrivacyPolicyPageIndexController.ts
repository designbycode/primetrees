import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
 * @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
 * @route '/privacy-policy'
 */
const PrivacyPolicyPageIndexController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: PrivacyPolicyPageIndexController.url(options),
    method: 'get',
})

PrivacyPolicyPageIndexController.definition = {
    methods: ["get","head"],
    url: '/privacy-policy',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
 * @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
 * @route '/privacy-policy'
 */
PrivacyPolicyPageIndexController.url = (options?: RouteQueryOptions) => {
    return PrivacyPolicyPageIndexController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
 * @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
 * @route '/privacy-policy'
 */
PrivacyPolicyPageIndexController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: PrivacyPolicyPageIndexController.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PrivacyPolicyPageIndexController::__invoke
 * @see app/Http/Controllers/PrivacyPolicyPageIndexController.php:13
 * @route '/privacy-policy'
 */
PrivacyPolicyPageIndexController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: PrivacyPolicyPageIndexController.url(options),
    method: 'head',
})
export default PrivacyPolicyPageIndexController