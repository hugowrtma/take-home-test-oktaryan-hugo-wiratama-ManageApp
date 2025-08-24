<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Faker\Factory as Faker;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create();
        $users = User::all();
        
        // Create products for each user
        foreach ($users as $user) {
            // Create between 3 and 10 random products for each user
            $numProducts = rand(3, 10);
            
            for ($i = 0; $i < $numProducts; $i++) {
                Product::create([
                    'user_id' => $user->id,
                    'name' => $faker->words(rand(2, 5), true),
                    'description' => $faker->paragraphs(rand(1, 3), true),
                    'price' => $faker->randomFloat(2, 5, 500),
                    'stock' => $faker->numberBetween(0, 200),
                ]);
            }
        }
    }
}
