<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tree_tree_category', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('tree_id')
                ->constrained('trees')
                ->cascadeOnDelete();
            $table->foreignId('tree_category_id')
                ->constrained('tree_categories')
                ->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['tree_id', 'tree_category_id']);
        });

        if (Schema::hasColumn('trees', 'tree_category_id')) {
            $now = now();
            $rows = DB::table('trees')
                ->whereNotNull('tree_category_id')
                ->select(['id as tree_id', 'tree_category_id'])
                ->get()
                ->map(fn (object $row): array => [
                    'tree_id' => $row->tree_id,
                    'tree_category_id' => $row->tree_category_id,
                    'created_at' => $now,
                    'updated_at' => $now,
                ])
                ->all();

            if ($rows !== []) {
                DB::table('tree_tree_category')->insertOrIgnore($rows);
            }

            Schema::table('trees', function (Blueprint $table): void {
                $table->dropForeign(['tree_category_id']);
                $table->dropIndex(['tree_category_id']);
                $table->dropColumn('tree_category_id');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (! Schema::hasColumn('trees', 'tree_category_id')) {
            Schema::table('trees', function (Blueprint $table): void {
                $table->foreignId('tree_category_id')
                    ->nullable()
                    ->after('id')
                    ->constrained('tree_categories')
                    ->cascadeOnDelete();
                $table->index('tree_category_id');
            });

            $pivots = DB::table('tree_tree_category')
                ->select(['tree_id', DB::raw('MIN(tree_category_id) as tree_category_id')])
                ->groupBy('tree_id')
                ->get();

            foreach ($pivots as $pivot) {
                DB::table('trees')
                    ->where('id', $pivot->tree_id)
                    ->update(['tree_category_id' => $pivot->tree_category_id]);
            }
        }

        Schema::dropIfExists('tree_tree_category');
    }
};
