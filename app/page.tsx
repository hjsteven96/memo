"use client";

import { useState, useEffect } from "react";

interface Vibe {
  title: string;
  content: string;
}

export default function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [vibes, setVibes] = useState<Vibe[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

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
    if (title.trim() === "" || content.trim() === "") return;
    setVibes([...vibes, { title, content }]);
    setTitle("");
    setContent("");
    setIsAdding(false);
    setSelectedIndex(vibes.length);
  };

  const handleDelete = (deleteIndex: number) => {
    setVibes(vibes.filter((_, i) => i !== deleteIndex));
    if (selectedIndex === deleteIndex) {
      setSelectedIndex(null);
    } else if (selectedIndex !== null && selectedIndex > deleteIndex) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const handleEdit = (index: number) => {
    setIsEditing(true);
    setEditTitle(vibes[index].title);
    setEditContent(vibes[index].content);
  };

  const handleSaveEdit = () => {
    if (selectedIndex === null || editTitle.trim() === "" || editContent.trim() === "") return;
    const updatedVibes = [...vibes];
    updatedVibes[selectedIndex] = { title: editTitle, content: editContent };
    setVibes(updatedVibes);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditTitle("");
    setEditContent("");
  };

  const getPreviewText = (text: string, maxLength: number = 50) => {
    const firstLine = text.split('\n')[0];
    return firstLine.length > maxLength 
      ? firstLine.substring(0, maxLength) + '...' 
      : firstLine;
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-100">
      {/* 왼쪽 사이드바 */}
      <div className="w-80 bg-white bg-opacity-50 border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-gray-800 text-3xl font-bold mb-4">My Vibe Canvas</h1>
          <button
            onClick={() => {
              setIsAdding(true);
              setSelectedIndex(null);
              setTitle("");
              setContent("");
            }}
            className="w-full bg-gradient-to-r from-blue-400 to-purple-400 text-white text-base px-4 py-2 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-shadow shadow"
          >
            + 새 메모
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {vibes.map((vibe, index) => (
            <div
              key={index}
              onClick={() => {
                setSelectedIndex(index);
                setIsAdding(false);
                setIsEditing(false);
              }}
              className={`p-4 rounded-lg cursor-pointer transition border ${
                selectedIndex === index
                  ? 'bg-blue-100 border-blue-300 shadow-md'
                  : 'bg-white bg-opacity-70 border-gray-200 hover:bg-opacity-90 hover:shadow'
              }`}
            >
              <h3 className="font-semibold text-gray-900 text-base mb-1 truncate">
                {vibe.title}
              </h3>
              <p className="text-gray-600 text-sm truncate">
                {getPreviewText(vibe.content)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 오른쪽 상세보기 영역 */}
      <div className="flex-1 flex flex-col">
        {isAdding ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="w-full max-w-2xl space-y-4">
              <h2 className="text-gray-800 text-3xl font-bold mb-6">새 메모 작성</h2>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="제목을 입력하세요"
                className="w-full px-4 py-3 rounded-lg text-gray-900 text-xl bg-white placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow"
              />
              <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="본문을 입력하세요"
                rows={12}
                className="w-full px-4 py-3 rounded-lg text-gray-900 text-lg bg-white placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow resize-none"
              />
              <div className="flex gap-3">
                <button
                  onClick={handleClick}
                  className="flex-1 bg-gradient-to-r from-blue-400 to-purple-400 text-white text-lg px-6 py-3 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-shadow shadow-md"
                >
                  저장
                </button>
                <button
                  onClick={() => {
                    setIsAdding(false);
                    setTitle("");
                    setContent("");
                  }}
                  className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        ) : selectedIndex !== null && vibes[selectedIndex] ? (
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-3xl mx-auto">
              {isEditing ? (
                <div className="space-y-4">
                  <h2 className="text-gray-800 text-3xl font-bold mb-6">메모 편집</h2>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={e => setEditTitle(e.target.value)}
                    placeholder="제목을 입력하세요"
                    className="w-full px-4 py-3 rounded-lg text-gray-900 text-xl bg-white placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow"
                  />
                  <textarea
                    value={editContent}
                    onChange={e => setEditContent(e.target.value)}
                    placeholder="본문을 입력하세요"
                    rows={12}
                    className="w-full px-4 py-3 rounded-lg text-gray-900 text-lg bg-white placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow resize-none"
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={handleSaveEdit}
                      className="flex-1 bg-gradient-to-r from-blue-400 to-purple-400 text-white text-lg px-6 py-3 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-shadow shadow-md"
                    >
                      저장
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                    >
                      취소
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white bg-opacity-80 rounded-2xl shadow-lg p-8">
                  <div className="flex items-start justify-between mb-6">
                    <h2 className="text-gray-900 text-4xl font-bold flex-1">
                      {vibes[selectedIndex].title}
                    </h2>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleEdit(selectedIndex)}
                        className="bg-blue-100 hover:bg-blue-200 text-blue-700 hover:text-blue-900 text-sm px-4 py-2 rounded-lg transition font-semibold shadow"
                      >
                        편집
                      </button>
                      <button
                        onClick={() => handleDelete(selectedIndex)}
                        className="bg-pink-100 hover:bg-pink-300 text-pink-700 hover:text-pink-900 text-sm px-4 py-2 rounded-lg transition font-semibold shadow"
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
                    {vibes[selectedIndex].content}
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <p className="text-2xl font-medium mb-2">메모를 선택하거나</p>
              <p className="text-xl">새 메모를 작성해보세요</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
