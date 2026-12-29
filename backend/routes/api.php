<?php

use App\Http\Controllers\Api\Admin\AuditLogController;
use App\Http\Controllers\Api\Admin\PageSectionController;
use App\Http\Controllers\Api\Admin\ResourceController;
use App\Http\Controllers\Api\Admin\SettingsController;
use App\Http\Controllers\Api\Admin\SpeakUpReportController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\Admin\SummaryController;
use App\Http\Controllers\Api\Admin\UploadController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\SiteController;
use App\Http\Controllers\Api\SpeakUpController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public API (read-only)
|--------------------------------------------------------------------------
*/
Route::get('/site', [SiteController::class, 'index']);
Route::get('/settings', [SiteController::class, 'settings']);
Route::get('/gallery', [SiteController::class, 'gallery']);
Route::get('/services/{slug}', [SiteController::class, 'service']);
Route::post('/speak-up', [SpeakUpController::class, 'store'])->middleware('throttle:10,1');

/*
|--------------------------------------------------------------------------
| Auth
|--------------------------------------------------------------------------
*/
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Admin resources (config-driven CRUD in config/cms.php)
    Route::get('/admin/summary', [SummaryController::class, 'index']);
    Route::get('/admin/settings', [SettingsController::class, 'index']);
    Route::put('/admin/settings', [SettingsController::class, 'update']);
    Route::post('/admin/uploads', [UploadController::class, 'store']);

    // Speak Up reports (declared before the generic {resource} routes)
    Route::get('/admin/speak-up-reports', [SpeakUpReportController::class, 'index']);
    Route::put('/admin/speak-up-reports/{id}', [SpeakUpReportController::class, 'update'])->whereNumber('id');
    Route::delete('/admin/speak-up-reports/{id}', [SpeakUpReportController::class, 'destroy'])->whereNumber('id');

    // Page section visibility & ordering (declared before the generic {resource} routes)
    Route::get('/admin/page-sections', [PageSectionController::class, 'index']);
    Route::post('/admin/page-sections/reorder', [PageSectionController::class, 'reorder']);
    Route::patch('/admin/page-sections/{id}/active', [PageSectionController::class, 'updateActive'])->whereNumber('id');

    // User management & audit trail (administrator only, declared before the generic {resource} routes)
    Route::middleware('administrator')->group(function () {
        Route::get('/admin/users', [UserController::class, 'index']);
        Route::post('/admin/users', [UserController::class, 'store']);
        Route::put('/admin/users/{id}', [UserController::class, 'update'])->whereNumber('id');
        Route::delete('/admin/users/{id}', [UserController::class, 'destroy'])->whereNumber('id');
        Route::get('/admin/audit-logs', [AuditLogController::class, 'index']);
    });

    Route::patch('/admin/{resource}/reorder', [ResourceController::class, 'reorder']);
    Route::patch('/admin/{resource}/{id}/active', [ResourceController::class, 'toggleActive']);
    Route::get('/admin/{resource}', [ResourceController::class, 'index']);
    Route::post('/admin/{resource}', [ResourceController::class, 'store']);
    Route::get('/admin/{resource}/{id}', [ResourceController::class, 'show']);
    Route::put('/admin/{resource}/{id}', [ResourceController::class, 'update']);
    Route::delete('/admin/{resource}/{id}', [ResourceController::class, 'destroy']);
});
