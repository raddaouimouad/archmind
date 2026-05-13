<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rule extends Model
{
    protected $fillable = ['project_id','name','type','severity','description','is_active'];
    protected $casts    = ['is_active' => 'boolean'];
}
