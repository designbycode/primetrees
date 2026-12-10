import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Filament\Pages\Backups::__invoke
 * @see app/Filament/Pages/Backups.php:7
 * @route '/admin/backups'
 */
export const backups = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: backups.url(options),
    method: 'get',
})

backups.definition = {
    methods: ["get","head"],
    url: '/admin/backups',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Pages\Backups::__invoke
 * @see app/Filament/Pages/Backups.php:7
 * @route '/admin/backups'
 */
backups.url = (options?: RouteQueryOptions) => {
    return backups.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Pages\Backups::__invoke
 * @see app/Filament/Pages/Backups.php:7
 * @route '/admin/backups'
 */
backups.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: backups.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Pages\Backups::__invoke
 * @see app/Filament/Pages/Backups.php:7
 * @route '/admin/backups'
 */
backups.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: backups.url(options),
    method: 'head',
})

/**
* @see \App\Filament\Pages\Settings::__invoke
 * @see app/Filament/Pages/Settings.php:7
 * @route '/admin/settings'
 */
export const settings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(options),
    method: 'get',
})

settings.definition = {
    methods: ["get","head"],
    url: '/admin/settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Pages\Settings::__invoke
 * @see app/Filament/Pages/Settings.php:7
 * @route '/admin/settings'
 */
settings.url = (options?: RouteQueryOptions) => {
    return settings.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Pages\Settings::__invoke
 * @see app/Filament/Pages/Settings.php:7
 * @route '/admin/settings'
 */
settings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Pages\Settings::__invoke
 * @see app/Filament/Pages/Settings.php:7
 * @route '/admin/settings'
 */
settings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: settings.url(options),
    method: 'head',
})

/**
* @see \Filament\Pages\Dashboard::__invoke
 * @see vendor/filament/filament/src/Pages/Dashboard.php:7
 * @route '/admin'
 */
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Filament\Pages\Dashboard::__invoke
 * @see vendor/filament/filament/src/Pages/Dashboard.php:7
 * @route '/admin'
 */
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see \Filament\Pages\Dashboard::__invoke
 * @see vendor/filament/filament/src/Pages/Dashboard.php:7
 * @route '/admin'
 */
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})
/**
* @see \Filament\Pages\Dashboard::__invoke
 * @see vendor/filament/filament/src/Pages/Dashboard.php:7
 * @route '/admin'
 */
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})
const pages = {
    backups: Object.assign(backups, backups),
settings: Object.assign(settings, settings),
dashboard: Object.assign(dashboard, dashboard),
}

export default pages