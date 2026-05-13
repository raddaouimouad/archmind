<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index() {
        $projects = Project::withCount(['analyses','rules'])
            ->where('user_id', auth()->id())
            ->latest()->get();
        return response()->json(['data' => $projects]);
    }

    public function store(Request $request) {
        $project = Project::create([
            ...$request->validate(['name'=>'required','tech_stack'=>'nullable','description'=>'nullable']),
            'user_id' => auth()->id(),
        ]);
        return response()->json(['data' => $project], 201);
    }

    public function destroy(Project $project) {
        $project->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
