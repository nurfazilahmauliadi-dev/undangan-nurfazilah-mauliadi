/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, MapPin, Calendar, Clock, Heart, Music } from 'lucide-react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);

  // Google Drive Direct Links
  const coverPhoto = "https://drive.google.com/thumbnail?id=197QKNl1bjI0ZzGyLQhIJKPqN1h0uluXc&sz=w1000";
  const galleryPhotos = [
    "https://drive.google.com/thumbnail?id=197QKNl1bjI0ZzGyLQhIJKPqN1h0uluXc&sz=w1000",
    "https://drive.google.com/thumbnail?id=1pHHhvQIBJEb9ayMlYB9xjYSxj-X07P2o&sz=w1000",
    "https://drive.google.com/thumbnail?id=1V-YCDzQLwWasQ68JyF_5gXdkjNH3dh9C&sz=w1000",
    "https://drive.google.com/thumbnail?id=1ozLQbC8frzSGd-T5Oc_RK1lARlA-nuWz&sz=w1000",
    "https://drive.google.com/thumbnail?id=1PjUUTfJV1DsRAi2fjGjY7CMHz4jw8KHJ&sz=w1000",
    "https://www.dropbox.com/scl/fi/a28j4n8jzt7vzcrm7tkx0/WhatsApp-Image-2026-04-14-at-23.23.28.jpeg?rlkey=zim6x77s6rdxfe0n5k4ijgr4x&st=enxmr8ca&raw=1"
  ];
  const videoUrl = "https://www.dropbox.com/scl/fi/64fcak82eoatveh1uk0g9/wedding-dila.mp4?rlkey=aae4i1r9au83ir4nbymqexoey&st=4zumajh6&raw=1";
  const videoUrl2 = "https://www.dropbox.com/scl/fi/8lzbrhlkr826ga5hj2bu9/video_2026-04-12_17-30-46.mp4?rlkey=pfm6cbm7vhnw5bv2ptymnx333&st=h8v4754o&raw=1";
  // Menggunakan link Dropbox dengan raw=1 untuk streaming langsung
  const musicUrl = "https://www.dropbox.com/scl/fi/1qife4r61gzct6jkz8htk/INTAT-PUAN-AMIHADI-OFFICIAL-MUSIC-VIDEO.mp3?rlkey=f12g765o4lfownyscjc4on0lu&st=d2q2afhn&raw=1";

  useEffect(() => {
    // Force load the audio on mount to ensure it's ready
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videoElement = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            videoElement.play().catch(e => console.log("Video autoplay failed", e));
          } else {
            videoElement.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    const timeoutId = setTimeout(() => {
      if (videoRef.current) observer.observe(videoRef.current);
      if (videoRef2.current) observer.observe(videoRef2.current);
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (videoRef.current) observer.unobserve(videoRef.current);
      if (videoRef2.current) observer.unobserve(videoRef2.current);
    };
  }, [isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    
    if (audioRef.current) {
      audioRef.current.volume = 1;
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
        }).catch(err => {
          console.error("Audio play failed:", err);
          setIsPlaying(false);
        });
      }
    }
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const [rsvpForm, setRsvpForm] = useState({ name: '', attendance: 'Hadir', message: '' });
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Target date: May 03, 2026, 08:00:00 (Preh Linto Baroe)
    const targetDate = new Date('2026-05-03T08:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo, saya ${rsvpForm.name}. Saya mengkonfirmasi bahwa saya *${rsvpForm.attendance}* pada acara pernikahan Nurfazilah & Mauliadi. Pesan: ${rsvpForm.message}`;
    const waUrl = `https://wa.me/6285296538720?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#1C1917] text-[#E8E1D5] font-sans overflow-x-hidden selection:bg-[#D4AF37]/30">
      <audio ref={audioRef} src={musicUrl} loop preload="auto" />

      {/* Floating Audio Button */}
      <AnimatePresence>
        {isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-[#292524] border border-[#D4AF37]/50 rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.3)] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1C1917] transition-colors"
            onClick={toggleAudio}
          >
            {isPlaying ? <Pause size={20} /> : <Music size={20} />}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen ? (
          <motion.div
            key="cover"
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1C1917] text-[#E8E1D5]"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
              style={{ backgroundImage: `url(${coverPhoto})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/60 via-[#1C1917]/40 to-[#1C1917]/90" />
            
            <div className="relative z-10 flex flex-col items-center text-center p-6 max-w-lg w-full">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-sm tracking-[0.2em] uppercase mb-4 text-[#A8A29E]"
              >
                The Wedding Of
              </motion.p>
              <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="font-serif text-5xl md:text-7xl mb-8 font-light tracking-wide text-[#D4AF37] drop-shadow-lg"
              >
                Nurfazilah <br/> <span className="text-3xl md:text-5xl italic text-[#E8E1D5]">&amp;</span> <br/> Mauliadi
              </motion.h1>
              
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                onClick={handleOpen}
                className="mt-8 px-8 py-3 bg-[#1C1917]/50 backdrop-blur-sm border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-[#1C1917] transition-all duration-300 tracking-widest text-sm uppercase flex items-center gap-2 shadow-lg"
              >
                <Heart size={16} />
                Buka Undangan
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-full max-w-md mx-auto bg-[#1C1917] shadow-[0_0_40px_rgba(0,0,0,0.3)] min-h-screen relative"
          >
            {/* Hero Section */}
            <section className="relative h-screen flex flex-col items-center justify-center text-center p-8 overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{ backgroundImage: `url(${coverPhoto})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/50 via-[#1C1917]/80 to-[#1C1917]" />
              
              <div className="relative z-10">
                <p className="text-sm tracking-[0.2em] uppercase mb-4 text-[#A8A29E]">Pernikahan</p>
                <h2 className="font-serif text-5xl mb-6 text-[#D4AF37]">Nurfazilah <br/><span className="text-3xl italic text-[#E8E1D5]">&amp;</span><br/> Mauliadi</h2>
                <p className="text-[#A8A29E] mb-8 max-w-xs mx-auto text-sm leading-relaxed">
                  "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya."
                  <br/><br/>
                  <span className="italic">(QS. Ar-Rum: 21)</span>
                </p>
              </div>
            </section>

            {/* Couple Section */}
            <section className="py-20 px-8 text-center bg-[#292524]">
              <h3 className="font-serif text-3xl mb-12 text-[#D4AF37]">Mempelai</h3>
              
              <div className="w-64 h-80 mx-auto rounded-t-full overflow-hidden mb-12 border-4 border-[#44403C] p-1 shadow-lg">
                <div className="w-full h-full rounded-t-full bg-[#1C1917] overflow-hidden">
                  <img src={coverPhoto} alt="Nurfazilah & Mauliadi" className="w-full h-full object-cover opacity-90" />
                </div>
              </div>

              <div className="flex flex-col items-center gap-8">
                <div>
                  <h4 className="font-serif text-2xl mb-2 text-[#D4AF37]">Nurfazilah</h4>
                  <p className="text-sm text-[#A8A29E]">Putri dari<br/><span className="text-[#D4AF37]">Bpk. Tgk M. Yusuf & Ibu Almh. Rusnah</span></p>
                </div>

                <div className="text-4xl font-serif text-[#D4AF37]">&amp;</div>

                <div>
                  <h4 className="font-serif text-2xl mb-2 text-[#D4AF37]">Mauliadi</h4>
                  <p className="text-sm text-[#A8A29E]">Putra dari<br/><span className="text-[#D4AF37]">Bpk. Tgk Abdul Hamid & Ibu Nurlaila</span></p>
                </div>
              </div>
            </section>

            {/* Events Section */}
            <section className="py-20 px-8 text-center bg-[#1C1917]">
              <h3 className="font-serif text-3xl mb-8 text-[#D4AF37]">Rangkaian Acara</h3>
              
              {/* Countdown Timer */}
              <div className="mb-12 flex justify-center gap-4">
                {[
                  { label: 'Hari', value: timeLeft.days },
                  { label: 'Jam', value: timeLeft.hours },
                  { label: 'Menit', value: timeLeft.minutes },
                  { label: 'Detik', value: timeLeft.seconds }
                ].map((item, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-[#292524] border border-[#44403C] text-[#D4AF37] rounded-2xl flex items-center justify-center font-serif text-2xl shadow-lg mb-2">
                      {item.value}
                    </div>
                    <span className="text-xs text-[#A8A29E] uppercase tracking-widest">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-8">
                <div className="bg-[#292524] p-8 rounded-2xl shadow-lg border border-[#44403C]">
                  <h4 className="font-serif text-2xl mb-4 text-[#D4AF37]">Akad Nikah</h4>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5] mb-2">
                    <Calendar size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">Kamis, 15 Januari 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5] mb-2">
                    <Clock size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">10:00 WIB - Selesai</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5]">
                    <MapPin size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">Kediaman Mempelai Wanita</span>
                  </div>
                </div>

                <div className="bg-[#292524] p-8 rounded-2xl shadow-lg border border-[#44403C]">
                  <h4 className="font-serif text-2xl mb-4 text-[#D4AF37]">Duek Pakat</h4>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5] mb-2">
                    <Calendar size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">Sabtu Malam Minggu, 25 April 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5]">
                    <Clock size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">19:30 WIB - Selesai</span>
                  </div>
                </div>

                <div className="bg-[#292524] p-8 rounded-2xl shadow-lg border border-[#44403C]">
                  <h4 className="font-serif text-2xl mb-4 text-[#D4AF37]">Preh Linto Baroe</h4>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5] mb-2">
                    <Calendar size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">Minggu, 03 Mei 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5]">
                    <Clock size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">10:00 WIB - Selesai</span>
                  </div>
                </div>

                <div className="bg-[#292524] p-8 rounded-2xl shadow-lg border border-[#44403C]">
                  <h4 className="font-serif text-2xl mb-4 text-[#D4AF37]">Intat Dara Baroe</h4>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5] mb-2">
                    <Calendar size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">Selasa, 05 Mei 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-[#E8E1D5]">
                    <Clock size={16} className="text-[#D4AF37]" />
                    <span className="text-sm">11:00 WIB - Selesai</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-[#292524] p-6 rounded-2xl border border-[#44403C] shadow-lg">
                <div className="flex items-center justify-center gap-2 text-[#E8E1D5] mb-4">
                  <MapPin size={20} className="text-[#D4AF37]" />
                  <h4 className="font-serif text-xl text-[#D4AF37]">Lokasi Acara</h4>
                </div>
                <p className="text-[#A8A29E] text-sm leading-relaxed">
                  Desa Matang Mee, Kec. Matang Kuli<br/>Aceh Utara
                </p>
                <a 
                  href="https://maps.google.com/?q=Desa+Matang+Mee,+Kec.+Matang+Kuli,+Aceh+Utara" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-6 px-6 py-2 bg-[#D4AF37] text-[#1C1917] rounded-full text-sm hover:bg-[#b5952f] transition-colors font-medium shadow-md"
                >
                  Buka Google Maps
                </a>
              </div>
            </section>

            {/* Gallery Section */}
            <section className="py-20 px-4 bg-[#292524] text-[#E8E1D5]">
              <h3 className="font-serif text-3xl mb-12 text-center text-[#D4AF37]">Our Moment</h3>
              
              <div className="grid grid-cols-2 gap-2 mb-2">
                {galleryPhotos.slice(0, 4).map((photo, index) => (
                  <div key={index} className="aspect-square overflow-hidden rounded-lg border border-[#44403C] shadow-md">
                    <img src={photo} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 opacity-90 hover:opacity-100" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 mb-8">
                {galleryPhotos.slice(4).map((photo, index) => (
                  <div key={index + 4} className="w-full aspect-[4/3] overflow-hidden rounded-lg border border-[#44403C] shadow-md">
                    <img src={photo} alt={`Gallery ${index + 5}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 opacity-90 hover:opacity-100" />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4">
                <div className="w-full aspect-[9/16] rounded-lg overflow-hidden bg-[#1C1917] border border-[#44403C] shadow-md relative">
                  <video 
                    ref={videoRef}
                    src={videoUrl} 
                    className="w-full h-full object-cover opacity-90"
                    muted
                    loop
                    playsInline
                  />
                </div>
                
                <div className="w-full aspect-[9/16] rounded-lg overflow-hidden bg-[#1C1917] border border-[#44403C] shadow-md relative">
                  <video 
                    ref={videoRef2}
                    src={videoUrl2} 
                    className="w-full h-full object-cover opacity-90"
                    muted
                    loop
                    playsInline
                  />
                </div>
              </div>
            </section>

            {/* RSVP Section */}
            <section className="py-20 px-8 bg-[#1C1917]">
              <h3 className="font-serif text-3xl mb-4 text-center text-[#D4AF37]">RSVP</h3>
              <p className="text-center text-[#A8A29E] text-sm mb-8">Kehadiran Anda adalah hadiah terindah bagi kami.</p>
              
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-[#A8A29E] mb-1">Nama Lengkap</label>
                  <input 
                    type="text" 
                    required
                    value={rsvpForm.name}
                    onChange={(e) => setRsvpForm({...rsvpForm, name: e.target.value})}
                    className="w-full px-4 py-3 bg-[#292524] border border-[#44403C] rounded-lg focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-[#E8E1D5] text-sm transition-all placeholder:text-[#78716C]"
                    placeholder="Masukkan nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#A8A29E] mb-1">Konfirmasi Kehadiran</label>
                  <select 
                    value={rsvpForm.attendance}
                    onChange={(e) => setRsvpForm({...rsvpForm, attendance: e.target.value})}
                    className="w-full px-4 py-3 bg-[#292524] border border-[#44403C] rounded-lg focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-[#E8E1D5] text-sm transition-all"
                  >
                    <option value="Hadir">Hadir</option>
                    <option value="Tidak Hadir">Tidak Hadir</option>
                    <option value="Masih Ragu">Masih Ragu</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#A8A29E] mb-1">Pesan & Doa</label>
                  <textarea 
                    rows={4}
                    value={rsvpForm.message}
                    onChange={(e) => setRsvpForm({...rsvpForm, message: e.target.value})}
                    className="w-full px-4 py-3 bg-[#292524] border border-[#44403C] rounded-lg focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-[#E8E1D5] text-sm resize-none transition-all placeholder:text-[#78716C]"
                    placeholder="Tuliskan pesan untuk mempelai"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-[#D4AF37] text-[#1C1917] rounded-lg font-medium hover:bg-[#b5952f] transition-colors text-sm uppercase tracking-wider shadow-md"
                >
                  Kirim Konfirmasi (WhatsApp)
                </button>
              </form>
            </section>

            {/* Footer */}
            <footer className="py-16 px-8 text-center bg-[#292524] border-t border-[#44403C]">
              <p className="text-[#A8A29E] text-sm mb-8 max-w-md mx-auto leading-relaxed">
                Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.
                <br/><br/>
                Jazakumullahu Khairan Katsiran<br/>
                Wassalamu'alaikum Warahmatullahi Wabarakatuh
              </p>
              
              <div className="mb-12">
                <p className="text-sm text-[#A8A29E] mb-4">Hormat kami,</p>
                <p className="font-serif text-xl text-[#D4AF37]">Tgk. M. Yusuf</p>
                <p className="font-serif text-xl text-[#D4AF37]">Almh. Rusnah</p>
                <p className="text-sm text-[#A8A29E] mt-2">Seluruh Ahli Famili</p>
              </div>

              <p className="font-serif text-3xl mb-12 text-[#D4AF37]">Nurfazilah & Mauliadi</p>
              
              <div className="pt-6 border-t border-[#44403C]">
                <p className="text-xs text-[#78716C]">
                  Desain by <span className="text-[#D4AF37] font-medium">cutlem.id</span>
                </p>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
