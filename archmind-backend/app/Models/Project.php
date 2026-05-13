<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = ['user_id','name','tech_stack','description','architecture_score'];

    public function analyses() { return $this->hasMany(Analysis::class); }
    public function rules()    { return $this->hasMany(Rule::class); }
    public function members()  { return $this->belongsToMany(User::class, 'project_user'); }
}
