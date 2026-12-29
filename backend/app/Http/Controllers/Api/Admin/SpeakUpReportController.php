<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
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

        AuditLog::record('update', 'speak-up-reports', $report->id, 'Memperbarui laporan '.$report->reference.' (status: '.$report->status.')');

        return response()->json($report);
    }

    public function destroy(int $id)
    {
        $report = SpeakUpReport::findOrFail($id);
        $reference = $report->reference;

        if ($report->attachment_path) {
            Storage::disk('public')->delete($report->attachment_path);
        }

        $report->delete();

        AuditLog::record('delete', 'speak-up-reports', $id, 'Menghapus laporan '.$reference);

        return response()->json(['ok' => true]);
    }
}
