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
        Button::create([
            'ua_title' => 'Що таке GreenMetric',
            'en_title' => 'What is GreenMetric',
            'ua_description' => 'UI GreenMetric — це щорічний міжнародний рейтинг ефективності університетів у сфері сталого розвитку. Університетам дають бали, що відображають їхні зусилля щодо зменшення екологічного сліду університету та підтримки освіти та досліджень.',
            'en_description' => 'The UI GreenMetric is an annual international ranking of the sustainability performance of universities. Universities are given a score reflecting their efforts in reducing the ecological footprint of the university and sustainability education and research.',
            'url' => 'https://en.wikipedia.org/wiki/UI_GreenMetric',
            'parent_id' => null,
        ]);

        Button::create([
            'ua_title' => 'Позиція ЗНТУ в GreenMetric',
            'en_title' => 'ZNU GreenMetric position',
            'ua_description' => 'Наразі ми не приймаємо участь в рейтингу GreenMetric, але виконавши план сталого розвитку до 2027, плануємо набрати необхідну кількість екологічних досягнень для прийнятя участі в конкурсі',
            'en_description' => 'We are not currently participating in the GreenMetric rating, but after implementing our sustainable development plan by 2027, we plan to gain the necessary number of environmental achievements to participate in the competition.',
            'url' => 'https://greenmetric.ui.ac.id/rankings/overall-rankings-2024',
            'parent_id' => null,
        ]);

        Button::create([
            'ua_title' => 'Екологічні патенти та досягнення',
            'en_title' => 'Environmental patents and achievements',
            'ua_description' => 'Спосіб керування активним фільтром та енергозберігаюча система електроживлення на його основі. Енергозберігаюче керування в системах автоматизованого електропривода та удосконалення оплати електроспоживачів за реактивну енергію',
            'en_description' => 'Active filter control method and energy-saving power supply system based on it. Energy-saving control in automated electric drive systems and improvement of payment of electricity consumers for reactive energy',
            'url' => 'https://zp.edu.ua/uploads/reclam_srd.pdf',
            'parent_id' => null,
        ]);

        Button::create([
            'ua_title' => 'Стратегія розвитку Національного університету "Запорізька політехніка" на період 2023-2027 років',
            'en_title' => 'Development Strategy of the National University "Zaporizhzhia Polytechnic" for the period 2023-2027',
            'ua_description' => 'Стратегія розвитку Національного університету «Запорізька політехніка» визначає напрямки розвитку Університету на сучасному етапі розвитку суспільства та економіки регіону та країни.',
            'en_description' => 'The Development Strategy of the National University "Zaporizhzhia Polytechnic" defines the development areas of the University at the current stage of the society and economy development of the region and country.',
            'url' => 'https://zp.edu.ua/uploads/pubdocs/2025/Nakaz_N61_vid_24.02.25.pdf',
            'parent_id' => null,
        ]);

        Button::create([
            'ua_title' => 'Сертифікація з енергоефективності',
            'en_title' => 'Energy efficiency certification',
            'ua_description' => '',
            'en_description' => '',
            'url' => 'https://zp.edu.ua/sertyfikaciya-z-energoefektyvnosti',
            'parent_id' => null,
        ]);

        Button::create([
            'ua_title' => 'Міжнародна науково-практична конференція «Бізнес-екосистеми: сталий розвиток 2025»',
            'en_title' => 'International Scientific and Practical Conference Business Ecosystems: Sustainable Development 2025 (BESD-2025)',
            'ua_description' => '',
            'en_description' => '',
            'url' => 'https://zp.edu.ua/conference-2025-1-1',
            'parent_id' => null,
        ]);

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
    }
}
