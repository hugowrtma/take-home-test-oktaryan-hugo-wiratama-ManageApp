<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
       // First seed users
       $this->call(UserSeeder::class);
        
       // Then seed products
       $this->call(ProductSeeder::class);
    }
}
