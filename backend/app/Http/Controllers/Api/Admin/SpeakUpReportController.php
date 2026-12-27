<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SpeakUpReport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SpeakUpReportController extends Controller
{
    public function index()
    {
        return response()->json(
            SpeakUpReport::query()->orderByDesc('created_at')->orderByDesc('id')->get()
        );
    }

    public function update(Request $request, int $id)
    {
        $data = $request->validate([
            'status' => 'required|in:baru,diproses,selesai',
            'admin_note' => 'nullable|string|max:5000',
        ]);

        $report = SpeakUpReport::findOrFail($id);
        $report->update($data);

        return response()->json($report);
    }

    public function destroy(int $id)
    {
        $report = SpeakUpReport::findOrFail($id);

        if ($report->attachment_path) {
            Storage::disk('public')->delete($report->attachment_path);
        }

        $report->delete();

        return response()->json(['ok' => true]);
    }
}
