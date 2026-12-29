<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AuditLog extends Model
{
    public const RESOURCE_LABELS = [
        'hero-slides' => 'Hero (Slides)',
        'features' => 'Fitur Unggulan',
        'services' => 'Layanan',
        'sub-services' => 'Sub Layanan',
        'partners' => 'Customer / Mitra',
        'gallery-categories' => 'Kategori Galeri',
        'gallery-images' => 'Galeri Foto',
        'legalities' => 'Legalitas',
        'values' => 'Nilai ROYAL',
        'mission-items' => 'Poin Misi',
        'faqs' => 'FAQ',
        'testimonials' => 'Testimoni',
        'contact-lines' => 'Baris Kontak',
        'footer-links' => 'Link Footer',
        'industries' => 'Industri',
        'impact-stats' => 'Dampak (Statistik)',
        'approach-items' => 'Pendekatan Kami',
        'insight-cards' => 'Wawasan',
        'speakup-sections' => 'Panduan Speak Up',
        'settings' => 'Pengaturan Situs',
        'page-sections' => 'Kelola Section',
        'speak-up-reports' => 'Laporan Speak Up',
        'users' => 'Kelola User',
        'profile' => 'Profil Saya',
        'auth' => 'Autentikasi',
    ];

    protected $fillable = [
        'user_id', 'user_name', 'action', 'resource', 'resource_id',
        'description', 'ip_address', 'user_agent',
    ];

    protected $casts = [
        'user_id' => 'integer',
        'resource_id' => 'integer',
    ];

    public static function record(
        string $action,
        ?string $resource = null,
        ?int $resourceId = null,
        ?string $description = null,
        ?User $user = null,
    ): self {
        $actor = $user ?? auth()->user();
        $request = request();

        return self::create([
            'user_id' => $actor?->getKey(),
            'user_name' => $actor?->name,
            'action' => $action,
            'resource' => $resource,
            'resource_id' => $resourceId,
            'description' => $description,
            'ip_address' => $request?->ip(),
            'user_agent' => $request?->userAgent(),
        ]);
    }

    public static function labelFor(?string $resource): string
    {
        if (! $resource) {
            return '';
        }

        return self::RESOURCE_LABELS[$resource] ?? ucwords(str_replace(['-', '_'], ' ', $resource));
    }
}
