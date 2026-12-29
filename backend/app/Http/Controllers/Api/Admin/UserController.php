<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        return response()->json(
            User::query()->orderBy('id')->get(['id', 'name', 'email', 'role', 'avatar_path', 'created_at', 'updated_at'])
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'role' => 'nullable|in:administrator,admin',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'role' => $data['role'] ?? 'admin',
            'password' => $data['password'],
        ]);

        AuditLog::record('create', 'users', $user->id, 'Menambah user: "'.$user->name.'" ('.$user->email.', role: '.$user->role.')');

        return response()->json($user, 201);
    }

    public function update(Request $request, int $id)
    {
        $user = User::findOrFail($id);

        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email,'.$user->id,
            'role' => 'nullable|in:administrator,admin',
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        $newRole = $data['role'] ?? $user->role;

        if ($user->id === $request->user()->id && $newRole !== $user->role) {
            return response()->json(['message' => 'Tidak dapat mengubah role akun sendiri.'], 422);
        }

        if ($user->role === 'administrator' && $newRole !== 'administrator') {
            if (User::query()->where('role', 'administrator')->count() <= 1) {
                return response()->json(['message' => 'Minimal harus ada satu administrator.'], 422);
            }
        }

        $user->name = $data['name'];
        $user->email = $data['email'];
        $user->role = $newRole;

        if (! empty($data['password'])) {
            $user->password = $data['password'];
        }

        $user->save();

        AuditLog::record('update', 'users', $user->id, 'Mengubah user: "'.$user->name.'" ('.$user->email.', role: '.$user->role.')');

        return response()->json($user);
    }

    public function destroy(Request $request, int $id)
    {
        $user = User::findOrFail($id);

        if ($request->user()->id === $user->id) {
            return response()->json(['message' => 'Tidak dapat menghapus akun yang sedang digunakan.'], 422);
        }

        if (User::query()->count() <= 1) {
            return response()->json(['message' => 'Minimal harus ada satu user admin.'], 422);
        }

        if ($user->role === 'administrator' && User::query()->where('role', 'administrator')->count() <= 1) {
            return response()->json(['message' => 'Minimal harus ada satu administrator.'], 422);
        }

        $label = $user->name.' ('.$user->email.')';
        $user->tokens()->delete();
        $user->delete();

        AuditLog::record('delete', 'users', $id, 'Menghapus user: "'.$label.'"');

        return response()->json(['ok' => true]);
    }
}
