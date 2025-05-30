<?php

namespace Database\Seeders;

use App\Enums\TagEnum;
use App\Models\Work;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class WorkSeeder extends Seeder
{
    public function run(): void
    {
        $works = [
            [
                'tag' => TagEnum::WORK,
                'ua_name' => 'Вплив забруднення повітря на здоров\'я населення',
                'en_name' => 'Impact of Air Pollution on Public Health',
                'ua_description' => 'Дослідження впливу забруднення повітря на захворюваність дихальної системи в великих містах України. Аналіз даних за останні 10 років.',
                'en_description' => 'Study of the impact of air pollution on respiratory diseases in large cities of Ukraine. Analysis of data over the last 10 years.',
                'url' => 'https://example.com/air-pollution-health'
            ],
            [
                'tag' => TagEnum::CONFERENCE,
                'ua_name' => 'Відновлювані джерела енергії в Україні: перспективи розвитку',
                'en_name' => 'Renewable Energy Sources in Ukraine: Development Prospects',
                'ua_description' => 'Аналіз потенціалу сонячної та вітрової енергетики в різних регіонах України. Економічні та екологічні переваги.',
                'en_description' => 'Analysis of the potential of solar and wind energy in different regions of Ukraine. Economic and environmental benefits.',
                'url' => 'https://example.com/renewable-energy-ukraine'
            ],
            [
                'tag' => TagEnum::WORK,
                'ua_name' => 'Ефективні методи переробки пластикових відходів',
                'en_name' => 'Effective Methods of Plastic Waste Recycling',
                'ua_description' => 'Огляд сучасних технологій переробки пластику та їх впровадження в Україні. Порівняльний аналіз з європейським досвідом.',
                'en_description' => 'Review of modern plastic recycling technologies and their implementation in Ukraine. Comparative analysis with European experience.',
                'url' => 'https://example.com/plastic-recycling-methods'
            ],
            [
                'tag' => TagEnum::NEWS,
                'ua_name' => 'Біорізноманіття Карпатського регіону: сучасні загрози',
                'en_name' => 'Biodiversity of the Carpathian Region: Current Threats',
                'ua_description' => 'Дослідження впливу змін клімату та антропогенного фактора на екосистеми Карпат. Рекомендації зі збереження біорізноманіття.',
                'en_description' => 'Study of the impact of climate change and anthropogenic factors on Carpathian ecosystems. Biodiversity conservation recommendations.',
                'url' => 'https://example.com/carpathian-biodiversity'
            ],
            [
                'tag' => TagEnum::REPORT,
                'ua_name' => 'Екологічні наслідки використання пестицидів в сільському господарстві',
                'en_name' => 'Environmental Consequences of Pesticide Use in Agriculture',
                'ua_description' => 'Дослідження впливу хімічних засобів захисту рослин на ґрунт та водні ресурси. Альтернативні методи захисту рослин.',
                'en_description' => 'Study of the impact of plant protection chemicals on soil and water resources. Alternative plant protection methods.',
                'url' => 'https://example.com/pesticides-environment'
            ]
        ];

        foreach ($works as $work) {
            Work::create($work);
        }
    }
}
