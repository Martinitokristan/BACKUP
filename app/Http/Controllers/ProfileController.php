<?php

namespace App\Http\Controllers;

use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ProfileController extends Controller
{
    /**
     * Store a newly created profile in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'fname' => 'required|string|max:255',
            'lname' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:profiles',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $profile = Profile::create($request->all());

        return response()->json([
            'message' => 'Profile created successfully',
            
        ], 201);
    }

    /**
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $profiles = Profile::whereNull('deleted_at')->get();
        return response()->json($profiles);
    }


    /**
     * Restore a soft deleted profile
     */
    public function restore($id)
    {
        $profile = Profile::withTrashed()->find($id);
        if (!$profile) {
            return response()->json(['message' => 'Profile not found'], 404);
        }
        $profile->restore();
        return response()->json([
            'message' => 'Profile restored successfully',
            'profile' => $profile
        ], 200);
    }

    /**
     * Update the specified profile in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $profile = Profile::find($id);
        
        if (!$profile) {
            return response()->json(['message' => 'Profile not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'fname' => 'required|string|max:255',
            'lname' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:profiles,email,' . $id,
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $profile->update($request->all());

        return response()->json([
            'message' => 'Profile updated successfully',
            'profile' => $profile
        ], 200);
    }

    /**
     * Remove the specified profile from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $profile = Profile::find($id);
        if (!$profile) {
            return response()->json(['message' => 'Profile not found'], 404);
        }
        $profile->deleted_at = now();
        $profile->save();
        return response()->json([
            'message' => 'Profile archived (soft deleted) successfully',
            'deleted_at' => $profile->deleted_at
        ], 200);
    }
    /**
     * Get archived (soft deleted) profiles
     */
    public function archivedProfiles()
    {
        $profiles = Profile::onlyTrashed()->get();
        return response()->json($profiles);
    }
}
