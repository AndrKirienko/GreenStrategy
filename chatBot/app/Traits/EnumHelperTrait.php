<?php

namespace App\Traits;

use App\Attributes\Currency;
use App\Attributes\Description;
use App\Attributes\EnLabel;
use App\Attributes\Label;
use App\Attributes\UaLabel;

trait EnumHelperTrait
{
    /**
     * @param \ReflectionEnumBackedCase $reflection
     * @param string $attributeClass
     * @return mixed|null
     */
    private static function getAttributeValue(\ReflectionEnumBackedCase $reflection, string $attributeClass): mixed
    {
        $attributes = $reflection->getAttributes($attributeClass);
        return !empty($attributes) ? $attributes[0]->newInstance()->get() : null;
    }

    /**
     * @return array
     */
    public static function getCases(): array
    {
        $cases = [];

        foreach (self::cases() as $case) {
            $reflection = new \ReflectionEnumBackedCase(self::class, $case->name);

            $caseData = [
                'name' => $case->name,
                'value' => $case->value,
                'en_label' => self::getAttributeValue($reflection, EnLabel::class),
                'ua_label' => self::getAttributeValue($reflection, UaLabel::class),
                'description' => self::getAttributeValue($reflection, Description::class),
            ];

            $cases[] = array_filter($caseData, function ($value) {
                return $value !== null;
            });
        }

        return $cases;
    }

    /**
     * @return array
     */
    public static function getCasesForSelect(): array
    {
        return array_map(function ($case) {
            return [
                'value' => $case->value,
                'label' => $case->label(),
            ];
        }, self::cases());
    }
}
