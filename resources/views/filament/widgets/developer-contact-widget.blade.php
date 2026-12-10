@php
    use Filament\Support\Icons\Heroicon;
@endphp

<x-filament-widgets::widget class="fi-filament-info-widget">
    <x-filament::section>
        <div class="fi-filament-info-widget-main">
            <div>
                <a
                    href="https://designbycode.co.za"
                    rel="noopener noreferrer"
                    target="_blank"
                    class="fi-section-header-heading"
                >
                    designbycode
                </a>
                <p class="fi-filament-info-widget-version">
                    Web Developer &amp; Support
                </p>
            </div>
        </div>

        <div class="fi-filament-info-widget-links">
            <x-filament::link
                color="gray"
                href="mailto:claude@designbycode.co.za"
                :icon="Heroicon::OutlinedEnvelope"
            >
                claude@designbycode.co.za
            </x-filament::link>

            <x-filament::link
                color="gray"
                href="mailto:mw@designbycode.co.za"
                :icon="Heroicon::OutlinedEnvelope"
            >
                mw@designbycode.co.za
            </x-filament::link>
        </div>
    </x-filament::section>
</x-filament-widgets::widget>
