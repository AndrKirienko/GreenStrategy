<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Button extends Model
{
    protected $fillable = [
        'ua_title',
        'en_title',
        'ua_description',
        'en_description',
        'url',
        'parent_id',
    ];

    protected $hidden = ['created_at', 'updated_at'];

    /**
     * Рекурсивное отношение для получения всех потомков.
     */
    public function children(): HasMany
    {
        return $this->hasMany(Button::class, 'parent_id');
    }

    /**
     * Получение родительской кнопки.
     */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(Button::class, 'parent_id');
    }
}
