<?php

namespace App\Enums;

use App\Attributes\UaLabel;
use App\Attributes\EnLabel;
use App\Traits\AttributableEnumTrait;
use App\Traits\EnumHelperTrait;

enum TagEnum: int
{
    use AttributableEnumTrait;
    use EnumHelperTrait;

    #[EnLabel('Reports')]
    #[UaLabel('Звіти')]
    case REPORT = 1;

    #[EnLabel('Conferences')]
    #[UaLabel('Конференції')]
    case CONFERENCE = 2;

    #[EnLabel('News')]
    #[UaLabel('Новини')]
    case NEWS = 3;

    #[EnLabel('Science works')]
    #[UaLabel('Наукові роботи')]
    case WORK = 4;

    /**
     * @param int $id
     * @return self|null
     */
    public static function getById(int $id): ?self
    {
        return self::tryFrom($id);
    }
}
