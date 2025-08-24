<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'totalProducts' => Product::count(),
            'yourProducts' => Product::where('user_id', auth()->id())->count(),
            'totalUsers' => User::count(),
        ]);
    }
}
