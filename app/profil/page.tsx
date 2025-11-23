"use client"

import Image from "next/image"
import { useState } from "react"

export default function ProfilePage() {
  const [name, setName] = useState("Shafira Setia A.A.")
  const [email, setEmail] = useState("Shamaow@gmail.com")
  const [bio, setBio] = useState("Saya adalah seorang developer yang suka membangun aplikasi modern.")

  return (
    <div className="text-blue-900 bg-blue-200 max-w-7xl mx-auto mt- p-10 font-mono  shadow rounded-lg">
      
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-black">Profil Pengguna</h1>

      {/* Foto Profil */}
      <div className="flex items-center gap-8 mb-8">
        <Image
          src="/img/download (2).jpg"
          alt="Foto Profil"
          width={200}
          height={200}
          className="rounded-full "
        />

        <div>
          <h2 className="text-xl font-semibold">{name}</h2>
          <p className="text-black">{email}</p>
        </div>
      </div>

      {/* Form Edit */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-black mb-1">
            Nama
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-1">
            Bio
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            className="w-full border rounded-md p-2"
          ></textarea>
        </div>
      </div>

      {/* Tombol Simpan */}
      <div className="mt-6">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Simpan Perubahan
        </button>
      </div>
    </div>
  )
}
