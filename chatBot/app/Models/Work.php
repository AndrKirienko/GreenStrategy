<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Work extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<string>
     */
    protected $fillable = [
        'ua_name',
        'en_name',
        'ua_description',
        'en_description',
        'url',
    ];

    /**
     * Get the name based on current locale.
     *
     * @return string
     */
    public function getNameAttribute(): string
    {
        return app()->getLocale() === 'uk' ? $this->ua_name : $this->en_name;
    }

    /**
     * Get the description based on current locale.
     *
     * @return string
     */
    public function getDescriptionAttribute(): string
    {
        return app()->getLocale() === 'uk' ? $this->ua_description : $this->en_description;
    }
}
