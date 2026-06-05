import { motion } from "framer-motion";
import { useState } from "react";
import { Clock } from "lucide-react";

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

const SCHEDULE_DATA: Record<string, { title: string; episode: number; time: string; genre: string[]; cover: string }[]> = {
  MON: [
    { title: "Attack on Titan", episode: 87, time: "9:00 AM", genre: ["Action", "Drama"], cover: "https://cdn.myanimelist.net/images/anime/10/47347.jpg" },
    { title: "Mob Psycho 100", episode: 12, time: "2:30 PM", genre: ["Action", "Comedy"], cover: "https://cdn.myanimelist.net/images/anime/8/80356.jpg" },
  ],
  TUE: [
    { title: "Jujutsu Kaisen", episode: 24, time: "11:00 AM", genre: ["Action", "Horror"], cover: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg" },
  ],
  WED: [
    { title: "Demon Slayer", episode: 11, time: "8:00 AM", genre: ["Action", "Fantasy"], cover: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg" },
    { title: "Hunter x Hunter", episode: 78, time: "3:00 PM", genre: ["Action", "Adventure"], cover: "https://cdn.myanimelist.net/images/anime/11/33657.jpg" },
  ],
  THU: [
    { title: "Death Note", episode: 37, time: "7:25 AM", genre: ["Mystery", "Thriller"], cover: "https://cdn.myanimelist.net/images/anime/9/9453.jpg" },
    { title: "Steins;Gate", episode: 24, time: "1:00 PM", genre: ["Sci-Fi", "Thriller"], cover: "https://cdn.myanimelist.net/images/anime/5/73199.jpg" },
  ],
  FRI: [
    { title: "Vinland Saga", episode: 24, time: "7:25 AM", genre: ["Action", "Drama"], cover: "https://cdn.myanimelist.net/images/anime/1517/100633.jpg" },
    { title: "One Punch Man", episode: 12, time: "4:00 PM", genre: ["Action", "Comedy"], cover: "https://cdn.myanimelist.net/images/anime/12/76049.jpg" },
  ],
  SAT: [
    { title: "Fullmetal Alchemist: Brotherhood", episode: 64, time: "10:00 AM", genre: ["Action", "Drama"], cover: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg" },
    { title: "Spy x Family", episode: 25, time: "2:00 PM", genre: ["Comedy", "Action"], cover: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg" },
  ],
  SUN: [
    { title: "Cowboy Bebop", episode: 26, time: "12:00 PM", genre: ["Action", "Sci-Fi"], cover: "https://cdn.myanimelist.net/images/anime/4/19644.jpg" },
  ],
};

const TODAY_INDEX = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

export default function Schedule() {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - TODAY_INDEX);

  const [selectedDay, setSelectedDay] = useState(DAYS[TODAY_INDEX]);

  const episodes = SCHEDULE_DATA[selectedDay] ?? [];

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header */}
      <div className="text-center pt-16 pb-12 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl text-white mb-3"
        >
          Weekly Schedule
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-white/40 text-sm font-mono"
        >
          Keep track of your favorite anime airing times
        </motion.p>
      </div>

      {/* Day picker */}
      <div className="flex justify-center gap-2 mb-12 px-4">
        {DAYS.map((day, i) => {
          const date = new Date(weekStart);
          date.setDate(weekStart.getDate() + i);
          const isSelected = selectedDay === day;
          const isToday = i === TODAY_INDEX;

          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`flex flex-col items-center px-4 py-3 border transition-all relative ${
                isSelected
                  ? "bg-white text-black border-white"
                  : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
              }`}
              data-testid={`day-${day}`}
            >
              {isToday && (
                <span className={`absolute -top-1.5 w-2 h-2 rounded-full ${isSelected ? "bg-black" : "bg-white"}`} />
              )}
              <span className="text-[10px] font-mono uppercase tracking-widest mb-1">{day}</span>
              <span className="text-lg font-serif">{date.getDate()}</span>
            </button>
          );
        })}
      </div>

      {/* Episodes for selected day */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pb-16">
        {episodes.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/20 font-serif text-2xl">No episodes scheduled</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {episodes.map((ep, i) => (
              <motion.div
                key={ep.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group flex gap-4 border border-white/5 p-4 hover:border-white/20 hover:bg-white/[0.02] transition-all cursor-pointer"
              >
                <img
                  src={ep.cover}
                  alt={ep.title}
                  className="w-20 h-24 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 flex-shrink-0"
                />
                <div className="flex-1">
                  <h3 className="text-white font-serif text-xl mb-1 leading-tight">{ep.title}</h3>
                  <p className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-3">
                    Episode {ep.episode}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {ep.genre.map((g) => (
                      <span key={g} className="text-[9px] font-mono uppercase tracking-widest border border-white/10 px-2 py-0.5 text-white/40">{g}</span>
                    ))}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="flex items-center gap-1.5 text-white text-lg font-mono">
                    <Clock className="w-3.5 h-3.5 text-white/30" />
                    {ep.time}
                  </div>
                  <p className="text-white/25 text-[10px] font-mono uppercase tracking-widest mt-1">
                    EP {ep.episode}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
