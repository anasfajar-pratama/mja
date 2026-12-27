<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SpeakUpReport;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SpeakUpController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'confidentiality' => 'required|in:rahasia,anonim',
            'reporter_name' => 'nullable|required_if:confidentiality,rahasia|string|max:255',
            'reporter_relation' => 'required|in:karyawan,mitra,pelanggan,masyarakat,lainnya',
            'reporter_company' => 'nullable|string|max:255',
            'reporter_email' => 'nullable|required_if:confidentiality,rahasia|email|max:255',
            'reporter_phone' => 'nullable|required_if:confidentiality,rahasia|string|max:40',
            'category' => 'required|string|max:150',
            'incident_date' => 'nullable|date|before_or_equal:today',
            'incident_location' => 'nullable|string|max:255',
            'involved_parties' => 'nullable|string|max:255',
            'description' => 'required|string|min:20|max:10000',
            'attachment' => 'nullable|file|mimes:pdf,jpg,jpeg,png,doc,docx|max:5120',
            'statement' => 'accepted',
        ], [
            'confidentiality.required' => 'Pilih preferensi kerahasiaan laporan.',
            'reporter_name.required_if' => 'Nama lengkap wajib diisi untuk laporan rahasia.',
            'reporter_relation.required' => 'Pilih hubungan Anda dengan perusahaan.',
            'reporter_email.required_if' => 'Email wajib diisi untuk laporan rahasia.',
            'reporter_email.email' => 'Format email tidak valid.',
            'reporter_phone.required_if' => 'Nomor telepon/WhatsApp wajib diisi untuk laporan rahasia.',
            'category.required' => 'Pilih kategori pengaduan.',
            'incident_date.before_or_equal' => 'Tanggal kejadian tidak boleh melewati hari ini.',
            'description.required' => 'Deskripsi kejadian wajib diisi.',
            'description.min' => 'Deskripsi kejadian minimal 20 karakter.',
            'attachment.mimes' => 'Lampiran harus berformat PDF, JPG, PNG, DOC, atau DOCX.',
            'attachment.max' => 'Ukuran lampiran maksimal 5 MB.',
            'statement.accepted' => 'Anda harus menyetujui pernyataan kebenaran laporan.',
        ]);

        $attachmentPath = null;

        if ($request->hasFile('attachment')) {
            $attachmentPath = $request->file('attachment')->store('media/speak-up', 'public');
        }

        $anonymous = $data['confidentiality'] === 'anonim';

        $report = SpeakUpReport::create([
            'reference' => $this->generateReference(),
            'confidentiality' => $data['confidentiality'],
            'reporter_name' => $anonymous ? null : ($data['reporter_name'] ?? null),
            'reporter_relation' => $data['reporter_relation'],
            'reporter_company' => $anonymous ? null : ($data['reporter_company'] ?? null),
            'reporter_email' => $anonymous ? null : ($data['reporter_email'] ?? null),
            'reporter_phone' => $anonymous ? null : ($data['reporter_phone'] ?? null),
            'category' => $data['category'],
            'incident_date' => $data['incident_date'] ?? null,
            'incident_location' => $data['incident_location'] ?? null,
            'involved_parties' => $data['involved_parties'] ?? null,
            'description' => $data['description'],
            'attachment_path' => $attachmentPath,
            'status' => 'baru',
        ]);

        return response()->json([
            'message' => 'Laporan Anda telah kami terima. Simpan nomor referensi berikut untuk menindaklanjuti laporan Anda.',
            'reference' => $report->reference,
        ], 201);
    }

    private function generateReference(): string
    {
        do {
            $reference = 'SU-'.now()->format('Y').'-'.Str::upper(Str::random(6));
        } while (SpeakUpReport::where('reference', $reference)->exists());

        return $reference;
    }
}
