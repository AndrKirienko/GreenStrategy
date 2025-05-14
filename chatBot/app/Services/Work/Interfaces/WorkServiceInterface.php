<?php
declare(strict_types=1);
declare(ticks=1);

namespace App\Services\Work\Interfaces;

use App\Models\User;
use App\Models\Work;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;

interface WorkServiceInterface
{
    /**
     * @param array $workData
     * @return Work
     */
    public function createWork(array $workData): Work;

    /**
     * @param Work $work
     * @param array $workData
     * @return Work
     */
    public function updateWork(Work $work, array $workData): Work;

    /**
     * @param array $filters
     * @return LengthAwarePaginator
     */
    public function showWorks(array $filters): LengthAwarePaginator;
}
