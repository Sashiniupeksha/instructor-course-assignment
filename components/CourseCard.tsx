"use client";

import { useState } from "react";
import { Bookmark, Star, Users } from "lucide-react";

export interface CourseCardProps {
  image?: string;
  category: string;
  instructor: string;
  instructorImage?: string;
  title: string;
  rating: string;
  reviews: string;
  students: string;
  level: string;
  tags: string[];
  originalPrice: string;
  price: string;
  defaultBookmarked?: boolean;
}

export default function CourseCard({
  image,
  category,
  instructor,
  instructorImage,
  title,
  rating,
  reviews,
  students,
  level,
  tags,
  originalPrice,
  price,
  defaultBookmarked = false,
}: CourseCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(defaultBookmarked);
  const [imgError, setImgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      
      <div className="relative h-50 bg-[#E2E8F0]">
        {image && !imgError ? (
          <img
            src={image}
            alt={title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : null}

        
        <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1 text-xs font-semibold text-gray-800 shadow-xs">
          {category}
        </span>

       
        <button
          onClick={() => setIsBookmarked(!isBookmarked)}
          aria-label="Bookmark course"
          aria-pressed={isBookmarked}
          className={`absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full shadow-xs transition-colors ${
            isBookmarked
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-500 hover:text-gray-800"
          }`}
        >
          <Bookmark
            className="h-4 w-4"
            fill={isBookmarked ? "currentColor" : "none"}
          />
        </button>
      </div>

     
      <div className="flex flex-1 flex-col p-4">
        {/* Instructor Info */}
        <div className="flex items-center gap-2">
          {instructorImage && !avatarError ? (
            <img
              src={instructorImage}
              alt={instructor}
              onError={() => setAvatarError(true)}
              className="h-6 w-6 rounded-full object-cover"
            />
          ) : (
            <span className="text-sm font-bold text-gray-800">
              {instructor.slice(0, 3)}
            </span>
          )}
          <p className="text-sm text-gray-500">{instructor}</p>
        </div>

        
        <h3 className="mt-2.5 text-lg font-bold leading-snug text-gray-900">
          {title}
        </h3>

        
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <div className="flex items-center gap-3 text-gray-500">
            <span className="inline-flex items-center gap-1 font-semibold text-gray-800">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {rating}
              <span className="font-normal text-gray-400">({reviews})</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-gray-400" />
              {students}
            </span>
          </div>

          <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-600">
            {level}
          </span>
        </div>

        
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>

        
        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900">{price}</span>
            <span className="text-sm text-gray-400 line-through">
              {originalPrice}
            </span>
          </div>

          <button className="cursor-pointer rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 sm:text-sm">
            Enroll Now
          </button>
        </div>
      </div>
    </article>
  );
}