<?php

namespace Database\Seeders;

use App\Enums\RolesEnum;
use App\Models\Language;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'root@root.ua'],
            [
                'name' => 'Root',
                'email_verified_at' => now(),
                'password' => bcrypt('password'),
            ]
        );
    }
}
