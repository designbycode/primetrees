import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Filament\Pages\Settings::__invoke
 * @see app/Filament/Pages/Settings.php:7
 * @route '/admin/settings'
 */
const Settings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Settings.url(options),
    method: 'get',
})

Settings.definition = {
    methods: ["get","head"],
    url: '/admin/settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Pages\Settings::__invoke
 * @see app/Filament/Pages/Settings.php:7
 * @route '/admin/settings'
 */
Settings.url = (options?: RouteQueryOptions) => {
    return Settings.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Pages\Settings::__invoke
 * @see app/Filament/Pages/Settings.php:7
 * @route '/admin/settings'
 */
Settings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Settings.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Pages\Settings::__invoke
 * @see app/Filament/Pages/Settings.php:7
 * @route '/admin/settings'
 */
Settings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Settings.url(options),
    method: 'head',
})
export default Settings