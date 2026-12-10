import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Filament\Pages\Backups::__invoke
 * @see app/Filament/Pages/Backups.php:7
 * @route '/admin/backups'
 */
const Backups = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Backups.url(options),
    method: 'get',
})

Backups.definition = {
    methods: ["get","head"],
    url: '/admin/backups',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Filament\Pages\Backups::__invoke
 * @see app/Filament/Pages/Backups.php:7
 * @route '/admin/backups'
 */
Backups.url = (options?: RouteQueryOptions) => {
    return Backups.definition.url + queryParams(options)
}

/**
* @see \App\Filament\Pages\Backups::__invoke
 * @see app/Filament/Pages/Backups.php:7
 * @route '/admin/backups'
 */
Backups.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: Backups.url(options),
    method: 'get',
})
/**
* @see \App\Filament\Pages\Backups::__invoke
 * @see app/Filament/Pages/Backups.php:7
 * @route '/admin/backups'
 */
Backups.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: Backups.url(options),
    method: 'head',
})
export default Backups