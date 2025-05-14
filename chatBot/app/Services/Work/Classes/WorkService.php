<?php
declare(strict_types=1);
declare(ticks=1);

namespace App\Services\Work\Classes;

use App\Models\User;
use App\Models\Work;
use App\Services\Work\Interfaces\WorkServiceInterface;
use Illuminate\Auth\Events\Registered;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;


class WorkService implements WorkServiceInterface
{

    public function createWork(array $workData): Work
    {
       $work = Work::create($workData);
       return $work;
    }

    public function updateWork(Work $work, array $workData): Work
    {
        $work->update($workData);
        return $work;
    }

    /**
     * @param array $filters
     * @return \Illuminate\Pagination\LengthAwarePaginator
     */
    public function showWorks(array $filters): LengthAwarePaginator
    {
        $locale = $filters['locale'] ?? app()->getLocale();
        $perPage = $filters['per_page'] ?? 15;

        $query = Work::query();

        if (!empty($filters['search'])) {
            $this->applySearch($query, $filters['search'], $locale);
        }

        $query->select([
            'id',
            $locale === 'uk' ? 'ua_name as name' : 'en_name as name',
            $locale === 'uk' ? 'ua_description as description' : 'en_description as description',
            'url',
            'created_at',
            'updated_at'
        ]);

        return $query->paginate($perPage);
    }

    protected function applySearch($query, string $searchTerm, string $locale): void
    {
        $nameField = $locale === 'uk' ? 'ua_name' : 'en_name';
        $descField = $locale === 'uk' ? 'ua_description' : 'en_description';

        $query->where(function($q) use ($nameField, $descField, $searchTerm) {
            $q->where($nameField, 'like', "%{$searchTerm}%")
                ->orWhere($descField, 'like', "%{$searchTerm}%");
        });
    }
}
