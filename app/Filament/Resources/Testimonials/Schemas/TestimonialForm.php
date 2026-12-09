<?php

namespace App\Filament\Resources\Testimonials\Schemas;

use Filament\Forms\Components\SpatieMediaLibraryFileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class TestimonialForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Client & Attribution')
                    ->description('Company name, client contact, and optional portrait or logo displayed on the testimonial card.')
                    ->columns(2)
                    ->schema([
                        TextInput::make('company')
                            ->required()
                            ->maxLength(255),
                        TextInput::make('author')
                            ->required()
                            ->maxLength(255),
                        SpatieMediaLibraryFileUpload::make('avatar_media')
                            ->label('Client Portrait / Logo')
                            ->collection('avatar')
                            ->image()
                            ->avatar()
                            ->columnSpanFull(),
                    ]),

                Section::make('Testimonial Copy')
                    ->description('Full client quote for the Testimonials page and an optional shorter excerpt for the Home page preview.')
                    ->schema([
                        Textarea::make('quote')
                            ->required()
                            ->rows(5)
                            ->columnSpanFull(),
                        Textarea::make('preview_quote')
                            ->label('Home Preview Excerpt')
                            ->rows(3)
                            ->helperText('Optional shorter quote shown on the Home page Trade Proof section. Falls back to the full quote if blank.')
                            ->columnSpanFull(),
                    ]),

                Section::make('Visibility & Placement')
                    ->description('Control whether this testimonial is published and whether it appears in the Home page featured preview. Display order can be reordered from the table.')
                    ->columns(2)
                    ->schema([
                        Toggle::make('is_active')
                            ->label('Published')
                            ->default(true)
                            ->required(),
                        Toggle::make('is_featured')
                            ->label('Featured on Home Page')
                            ->default(false),
                    ]),
            ])
            ->columns(1);
    }
}
