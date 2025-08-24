#!/bin/bash

echo "Refreshing database and running seeders..."
php artisan migrate:fresh --seed

echo "Database seeded successfully!"
