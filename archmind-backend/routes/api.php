<?php
use App\Http\Controllers\{AuthController, ProjectController, AnalysisController, RuleController};
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;

// Auth public
Route::post('/auth/login', [AuthController::class, 'login']);

// Auth protégé
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me',      [AuthController::class, 'me']);

    Route::apiResource('projects', ProjectController::class);
    Route::get('/projects/{project}/analyses', [AnalysisController::class, 'index']);
    Route::post('/projects/{project}/analyses',[AnalysisController::class, 'store']);
    Route::get('/analyses/history',            [AnalysisController::class, 'history']);

    Route::get('/projects/{project}/rules',  [RuleController::class, 'index']);
    Route::post('/projects/{project}/rules', [RuleController::class, 'store']);
    Route::put('/rules/{rule}',              [RuleController::class, 'update']);
    Route::delete('/rules/{rule}',           [RuleController::class, 'destroy']);

    Route::get('/dashboard/stats',    [DashboardController::class, 'stats']);
    Route::get('/dashboard/activity', [DashboardController::class, 'activity']);
});