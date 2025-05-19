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
        $allReports = Button::create([
            'ua_title' => 'Звіти зі сталого розвитку',
            'en_title' => 'Reports',
            'url' => null,
            'parent_id' => null,
        ]);

        $reports2025 = Button::create([
            'ua_title' => 'Звіти зі сталого розвитку за 2025',
            'en_title' => 'Reports 2025',
            'url' => null,
            'parent_id' => $allReports->id,
        ]);

        $reports2024 = Button::create([
            'ua_title' => 'Звіти зі сталого розвитку за 2024',
            'en_title' => 'Reports 2024',
            'url' => null,
            'parent_id' => $allReports->id,
        ]);

        $reports2023 = Button::create([
            'ua_title' => 'Звіти зі сталого розвитку за 2023',
            'en_title' => 'Reports 2023',
            'url' => null,
            'parent_id' => $allReports->id,
        ]);


        Button::create([
            'ua_title' => 'Звіт за весну 2023',
            'en_title' => 'Report spring 2023',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2023/spring',
            'parent_id' => $reports2023->id,
        ]);
        Button::create([
            'ua_title' => 'Звіт за літо 2023',
            'en_title' => 'Report summer 2023',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2023/summer',
            'parent_id' => $reports2023->id,
        ]);
        Button::create([
            'ua_title' => 'Звіт за осінь 2023',
            'en_title' => 'Report autumn 2023',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2023/autumn',
            'parent_id' => $reports2023->id,
        ]);
        Button::create([
            'ua_title' => 'Звіт за зиму 2023',
            'en_title' => 'Report winter 2023',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2023/winter',
            'parent_id' => $reports2023->id,
        ]);


        Button::create([
            'ua_title' => 'Звіт за весну 2024',
            'en_title' => 'Report spring 2024',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2024/spring',
            'parent_id' => $reports2024->id,
        ]);
        Button::create([
            'ua_title' => 'Звіт за літо 2024',
            'en_title' => 'Report summer 2024',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2024/summer',
            'parent_id' => $reports2024->id,
        ]);
        Button::create([
            'ua_title' => 'Звіт за осінь 2024',
            'en_title' => 'Report autumn 2024',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2024/autumn',
            'parent_id' => $reports2024->id,
        ]);
        Button::create([
            'ua_title' => 'Звіт за зиму 2024',
            'en_title' => 'Report winter 2024',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2024/winter',
            'parent_id' => $reports2024->id,
        ]);


        Button::create([
            'ua_title' => 'Звіт за весну 2025',
            'en_title' => 'Report spring 2025',
            'ua_description' => 'Звітуємо що все дуже добре, добре добре, повний звіт за кнопкою нижче',
            'en_description' => 'Reporting that everything is Ok, okey, fantastic. Click button to see details',
            'url' => '/report/2025/spring',
            'parent_id' => $reports2025->id,
        ]);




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
            'ua_title' => 'Користувач 1',
            'en_title' => 'User 1',
            'ua_description' => 'Опис кнопки користувача 1',
            'en_description' => 'User button description 1',
            'url' => '/admin/settings/general',
            'parent_id' => $settings->id,
        ]);

        Button::create([
            'ua_title' => 'Користувач 2',
            'en_title' => 'User 2',
            'ua_description' => 'Опис кнопки користувача 2',
            'en_description' => 'User button description 2',
            'url' => '/admin/settings/security',
            'parent_id' => $settings->id,
        ]);
    }
}
