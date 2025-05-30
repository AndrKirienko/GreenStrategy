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
    /**
     * @param array $workData
     * @return Work
     */
    public function createWork(array $workData): Work
    {
       $work = Work::create($workData);
       return $work;
    }

    /**
     * @param Work $work
     * @param array $workData
     * @return Work
     */
    public function updateWork(Work $work, array $workData): Work
    {
        $work->update($workData);
        return $work;
    }

    /**
     * @param array $filters
     * @return LengthAwarePaginator
     */
    public function showWorks(array $filters): LengthAwarePaginator
    {
        $locale = $filters['locale'] ?? '';
        $perPage = $filters['per_page'] ?? 15;

        $query = Work::query();

        if (!empty($filters['search'])) {
            $this->applySearch($query, $filters['search'], $locale);
        }

        if (!empty($filters['tag'])) {
            $query->where('tag', (int) $filters['tag']);
        }

        if ($locale) {
            $query->select([
                'id',
                $locale === 'uk' ? 'ua_name as name' : 'en_name as name',
                $locale === 'uk' ? 'ua_description as description' : 'en_description as description',
                'url',
                'created_at',
                'updated_at'
            ]);
        }

        return $query->paginate($perPage);
    }

    /**
     * @param $query
     * @param string $searchTerm
     * @param string $locale
     * @return void
     */
    protected function applySearch($query, string $searchTerm, string $locale): void
    {
        $query->where(function ($q) use ($searchTerm, $locale) {
            if ($locale === 'uk') {
                $q->where('ua_name', 'like', "%{$searchTerm}%")
                    ->orWhere('ua_description', 'like', "%{$searchTerm}%");
            } elseif ($locale === 'en') {
                $q->where('en_name', 'like', "%{$searchTerm}%")
                    ->orWhere('en_description', 'like', "%{$searchTerm}%");
            } else {
                $q->where('ua_name', 'like', "%{$searchTerm}%")
                    ->orWhere('ua_description', 'like', "%{$searchTerm}%")
                    ->orWhere('en_name', 'like', "%{$searchTerm}%")
                    ->orWhere('en_description', 'like', "%{$searchTerm}%");
            }
        });
    }
}
