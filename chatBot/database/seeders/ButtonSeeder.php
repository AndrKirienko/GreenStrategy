<?php

namespace Database\Seeders;

use App\Models\Button;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ButtonSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $main = Button::create([
            'ua_title' => 'Меню администратора',
            'en_title' => 'Admin menu',
            'url' => null,
            'parent_id' => null,
        ]);

        $users = Button::create([
            'ua_title' => 'Користувачі',
            'en_title' => 'Users',
            'ua_description' => 'Опис кнопки користувача',
            'en_description' => 'User button description',
            'url' => '/admin/users',
            'parent_id' => $main->id,
        ]);

        $settings = Button::create([
            'ua_title' => 'Налаштування',
            'en_title' => 'Options',
            'url' => null,
            'parent_id' => $main->id,
        ]);

        // Вложенный уровень
        Button::create([
            'ua_title' => 'Користувачі 1',
            'en_title' => 'Users 1',
            'ua_description' => 'Опис кнопки користувача 1',
            'en_description' => 'User button description 1',
            'url' => '/admin/settings/general',
            'parent_id' => $settings->id,
        ]);

        Button::create([
            'ua_title' => 'Користувач 2',
            'en_title' => 'Users 2',
            'ua_description' => 'Опис кнопки користувача 2',
            'en_description' => 'User button description 2',
            'url' => '/admin/settings/security',
            'parent_id' => $settings->id,
        ]);
    }
}
