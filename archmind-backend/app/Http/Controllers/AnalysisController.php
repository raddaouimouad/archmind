<?php

namespace App\Http\Controllers;

use App\Models\Analysis;
use App\Models\Project;
use Illuminate\Http\Request;

class AnalysisController extends Controller
{
    public function store(Request $request, Project $project) {
        $request->validate(['code' => 'required', 'filename' => 'required']);

        // Analyse simple du code
        $violations = $this->analyseCode($request->code);
        $score      = max(0, 100 - (count($violations) * 15));

        $analysis = Analysis::create([
            'project_id' => $project->id,
            'user_id'    => auth()->id(),
            'filename'   => $request->filename,
            'code'       => $request->code,
            'score'      => $score,
            'violations' => $violations,
        ]);

        // Update project score
        $project->update(['architecture_score' => $score]);

        return response()->json($analysis);
    }

    private function analyseCode(string $code): array {
        $violations = [];

        // Règle 1 : business logic dans controller
        if (str_contains($code, 'Controller') && 
            (str_contains($code, 'DB::') || str_contains($code, '->where(') || str_contains($code, 'calculate'))) {
            $violations[] = [
                'severity'   => 'error',
                'title'      => 'Business logic in controller',
                'message'    => 'Controller contains DB queries or business logic.',
                'suggestion' => 'Move this logic to a Service class.',
            ];
        }

        // Règle 2 : raw SQL
        if (str_contains($code, 'DB::select') || str_contains($code, 'DB::statement')) {
            $violations[] = [
                'severity'   => 'warning',
                'title'      => 'Raw SQL query detected',
                'message'    => 'Use Eloquent ORM instead of raw SQL.',
                'suggestion' => 'Replace with Eloquent model or Repository.',
            ];
        }

        // Règle 3 : var_dump / dd oublié
        if (str_contains($code, 'var_dump') || str_contains($code, 'dd(') || str_contains($code, 'dump(')) {
            $violations[] = [
                'severity'   => 'warning',
                'title'      => 'Debug statement left in code',
                'message'    => 'Remove debug statements before committing.',
                'suggestion' => 'Delete var_dump / dd() calls.',
            ];
        }

        return $violations;
    }

    public function history() {
        $analyses = Analysis::where('user_id', auth()->id())
            ->latest()->take(20)->get();
        return response()->json(['data' => $analyses]);
    }
}
