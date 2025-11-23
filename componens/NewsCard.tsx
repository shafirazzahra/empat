import React from "react";

interface NewsCardProps {
  title: string;
  desc: string;
  date: string;
  image: string;
}

export default function NewsCard({ title, desc, date, image }: NewsCardProps) {
  return (
    <div className=" font-mono max-w-md bg-blue-200 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={image}
        alt={title}
        className="h-80 w-full object-cover "
      />

      <div className="p-3">
        <p className="font-mono text-gray-400">{date}</p>
        <h2 className="text-xl font-semibold mt- text-black">{title}</h2>
        <p className="text-gray-600 mt-2">{desc}</p>
      </div>
    </div>
  );
}
