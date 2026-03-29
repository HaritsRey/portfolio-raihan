import Image from "next/image";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaYoutube,
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-white text-gray-800">

      {/* NAVBAR */}
      <header className="flex justify-between items-center px-10 py-5 border-b">
        <h1 className="text-purple-600 font-bold">harits.dev</h1>

        <nav className="hidden md:flex gap-8 text-sm">
          <a href="#home">Beranda</a>
          <a href="#about">Tentang Saya</a>
          <a href="#contact">Kontak</a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center justify-between px-10 py-20"
      >
        {/* TEXT */}
        <div className="max-w-xl">
          <p className="text-purple-600 font-semibold mb-2">
            Halo Semua 👋, Saya
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Raihan Harits Ulianto
          </h1>

          <p className="text-gray-600 mb-2">
            Mahasiswa - UIN SUSKA RIAU
          </p>

          <p className="text-gray-500 mb-6">
            Seorang mahasiswa yang sedang belajar framework dan terus berkembang
            menjadi programmer yang lebih baik.
          </p>

          <a
            href="#contact"
            className="bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition"
          >
            Hubungi Saya
          </a>
        </div>

        {/* FOTO */}
        <div className="mt-10 md:mt-0">
          <div className="w-72 h-72 rounded-full overflow-hidden shadow-lg">
            <Image
              src="/profile.png"
              alt="profile"
              width={300}
              height={300}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-10 py-20 bg-gray-50">
        <div className="grid md:grid-cols-2 gap-10">

          {/* DESKRIPSI */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Tentang Saya
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Saya adalah mahasiswa jurusan Teknik Informatika, Fakultas Sains dan Teknologi,
              dari UIN SUSKA RIAU. Saat ini saya berada di semester kedua dan masih dalam
              proses belajar untuk menjadi lebih baik di bidang saya.
            </p>

            <p className="text-gray-600 leading-relaxed mt-4">
              Saya memiliki tekad untuk menjadi seorang programmer yang dapat membanggakan
              diri saya sendiri dan juga kampus saya. Saya terus belajar dan berkembang
              setiap hari untuk mencapai tujuan tersebut.
            </p>
          </div>

          {/* SKILL */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Keahlian & Hobi
            </h2>

            <ul className="text-gray-600 space-y-2">
              <li>• HTML (Pemula)</li>
              <li>• CSS (Pemula)</li>
              <li>• JavaScript (Pemula)</li>
              <li>• React (Pemula)</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-2">
              Hobi
            </h3>

            <ul className="text-gray-600 space-y-2">
              <li>• Editing</li>
              <li>• Design</li>
            </ul>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-10 py-20 text-center">
        <p className="text-purple-600 font-semibold mb-2">Kontak</p>

        <h2 className="text-4xl font-bold mb-6">Hubungi Saya</h2>

        <div className="flex justify-center gap-4 mb-10 flex-wrap">

          {/* WHATSAPP */}
          <a
            href="https://wa.me/6289626942968"
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp"
            className="p-3 border rounded-full hover:bg-green-500 hover:text-white transition transform hover:scale-110"
          >
            <FaPhone />
          </a>

          {/* EMAIL */}
          <a
            href="mailto:raihanharr@gmail.com"
            title="Email"
            className="p-3 border rounded-full hover:bg-red-500 hover:text-white transition transform hover:scale-110"
          >
            <FaEnvelope />
          </a>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/raihan-harits-ulianto-teknik-informatika-6442033bb/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="p-3 border rounded-full hover:bg-blue-600 hover:text-white transition transform hover:scale-110"
          >
            <FaLinkedin />
          </a>

          {/* GITHUB */}
          <a
            href="https://github.com/HaritsRey"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="p-3 border rounded-full hover:bg-gray-800 hover:text-white transition transform hover:scale-110"
          >
            <FaGithub />
          </a>

          {/* YOUTUBE */}
          <a
            href="https://www.youtube.com/@RAIHANHARITSULIANTOTeknikInfor"
            target="_blank"
            rel="noopener noreferrer"
            title="YouTube"
            className="p-3 border rounded-full hover:bg-red-600 hover:text-white transition transform hover:scale-110"
          >
            <FaYoutube />
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-5">
        <p>© 2026 harits.dev - All Rights Reserved</p>
      </footer>

    </div>
  );
}