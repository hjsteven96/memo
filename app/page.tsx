"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [vibes, setVibes] = useState<string[]>([]);

  // localStorage에서 초기 상태 불러오기
  useEffect(() => {
    const storedVibes = localStorage.getItem("vibes");
    if (storedVibes) {
      try {
        setVibes(JSON.parse(storedVibes));
      } catch (e) {
        setVibes([]);
      }
    }
  }, []);

  // vibes가 변경될 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem("vibes", JSON.stringify(vibes));
  }, [vibes]);

  const handleClick = () => {
    if (inputValue.trim() === "") return;
    setVibes([...vibes, inputValue]);
    setInputValue("");
  };

  const handleDelete = (deleteIndex: number) => {
    setVibes(vibes.filter((_, i) => i !== deleteIndex));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-teal-50 via-blue-50 to-purple-100 flex-col transition-all">
      <h1 className="text-gray-800 text-6xl font-bold text-center mb-8 drop-shadow-md">
        My Vibe Canvas
      </h1>
      <input
        type="text"
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        placeholder="Vibe를 입력하세요"
        className="mb-4 px-4 py-2 rounded-lg text-gray-900 text-lg bg-white placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow"
      />
      <button
        onClick={handleClick}
        className="bg-gradient-to-r from-blue-400 to-purple-400 text-white text-xl px-6 py-3 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-shadow shadow-md mb-8"
      >
        Vibe 추가
      </button>
      <ul className="w-full max-w-md space-y-4">
        {vibes.map((vibe, index) => (
          <li
            key={index}
            className="bg-white bg-opacity-80 border border-blue-100 rounded-2xl shadow-md px-6 py-4 flex items-center justify-between hover:shadow-lg transition group"
          >
            <span className="text-gray-800 text-lg font-medium drop-shadow">{vibe}</span>
            <button
              onClick={() => handleDelete(index)}
              className="ml-4 bg-pink-100 hover:bg-pink-300 text-pink-700 hover:text-pink-900 text-sm px-4 py-1.5 rounded-lg transition font-semibold shadow group-hover:scale-105"
            >
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
