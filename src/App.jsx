function App() {
  return (
    <div className="bg-[#f5ebe0] min-h-screen font-sans scroll-smooth">

      {/* NAVBAR */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-lg font-bold text-[#6b4f4f]">Adinda Balqis Ramadhani Zinta</h1>
        <div className="space-x-6 text-sm">
          <a href="#home" className="hover:text-[#a98467] transition">Home</a>
          <a href="#about" className="hover:text-[#a98467] transition">About</a>
          <a href="#project" className="hover:text-[#a98467] transition">Project</a>
          <a href="#contact" className="hover:text-[#a98467] transition">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="text-center py-20 bg-gradient-to-br from-[#e3d5ca] to-[#d5bdaf] scroll-mt-20">
        <img
          src="/profil.jpg"
          className="w-32 h-32 object-cover rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
        />
        <h1 className="text-3xl font-bold text-[#3e3e3e]">
          Adinda Balqis Ramadhani Zinta
        </h1>
        <p className="text-gray-600 mt-2">
          Teknik Informatika
        </p>

        <a href="#project">
          <button className="mt-4 px-6 py-2 bg-[#a98467] text-white rounded-full hover:bg-[#6b4f4f] transition">
            Lihat Portofolio
          </button>
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-4xl mx-auto p-10 scroll-mt-24">
        <h2 className="text-xl font-bold mb-3 text-[#6b4f4f]">
          Tentang Saya
        </h2>
        <p className="text-gray-600 leading-relaxed text-justify">
        Saya adalah mahasiswa Teknik Informatika yang memiliki ketertarikan dalam pengembangan aplikasi mobile dan web. Saya senang mempelajari hal-hal baru di bidang teknologi, khususnya yang berkaitan dengan pembuatan aplikasi yang bermanfaat dan mudah digunakan.

        Selama masa perkuliahan, saya sudah mulai mencoba mengembangkan beberapa project sederhana, seperti aplikasi mobile dan website profil pribadi. Dari pengalaman tersebut, saya belajar bagaimana menyusun tampilan yang baik, memahami logika program, serta menyelesaikan masalah yang muncul saat proses pengembangan.

        Saya juga terbiasa bekerja secara mandiri maupun dalam tim, serta selalu berusaha untuk terus meningkatkan kemampuan saya. Ke depannya, saya ingin mengembangkan skill lebih jauh dan berkontribusi dalam pembuatan aplikasi yang dapat memberikan manfaat bagi banyak orang.
        </p>

      </section>

      {/* SKILL */}
      <section className="max-w-4xl mx-auto p-10">
        <h2 className="text-xl font-bold mb-4 text-[#6b4f4f]">
          Skill
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {["HTML", "CSS", "JavaScript", "React", "Android Studio"].map((skill) => (
            <div
              key={skill}
              className="bg-white p-4 rounded-xl shadow hover:scale-105 hover:bg-[#f5ebe0] transition text-center"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT */}
      <section id="project" className="max-w-4xl mx-auto p-10 scroll-mt-24">
        <h2 className="text-xl font-bold mb-4 text-[#6b4f4f]">
          Portofolio
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition">
            <h3 className="font-semibold text-lg text-[#3e3e3e]">
              ☕ Aplikasi Cafe
            </h3>
            <p className="text-gray-500 text-sm mt-3">
              Aplikasi mobile berbasis Android untuk pemesanan menu cafe. 
              Memiliki fitur pemilihan menu, keranjang belanja, dan perhitungan total harga.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Teknologi: Java, Kotlin
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition">
            <h3 className="font-semibold text-lg text-[#3e3e3e]">
              🌐 Website Profil
            </h3>
            <p className="text-gray-500 text-sm mt-3">
              Website profil pribadi menggunakan React dan Tailwind CSS dengan desain modern, responsif, dan interaktif.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Teknologi: React, Tailwind CSS
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-4xl mx-auto p-10 scroll-mt-24">
        <h2 className="text-xl font-bold mb-3 text-[#6b4f4f]">
          Kontak
        </h2>

        <div className="bg-white p-4 rounded-xl shadow space-y-2">
          <p className="text-gray-600">📧 Email: adindabalqis245@gmail.com</p>
          <p className="text-gray-600">📷 Instagram: @dblqss_</p>
          <p className="text-gray-600">💻 GitHub: github.com/dblqs</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center p-4 text-gray-500 text-sm">
        © 2026 Adinda Balqis Website Profile
      </footer>

    </div>
  )
}

export default App
