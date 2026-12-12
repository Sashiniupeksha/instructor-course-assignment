"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export interface InstructorCardProps {
  name: string;
  title: string;
  image: string;
  banner: string;
  bio: string;
  enrollments: string;
  followers: number;
  rating: string;
  expertise: string[];
}

export default function InstructorCard({
  name,
  title,
  image,
  banner,
  bio,
  enrollments,
  followers,
  rating,
  expertise,
}: InstructorCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
      
      <div className="relative h-40">
        <img
          src={banner}
          alt="Instructor banner"
          className="h-full w-full object-cover"
        />

        <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-indigo-600">
          Top Educator
        </span>
      </div>

      <div className="relative px-6 pb-6">
        
        <img
          src={image}
          alt={name}
          className="-mt-14 h-24 w-24 rounded-full border-4 border-white object-cover"
        />

        
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{name}</h2>
            <p className="text-sm text-indigo-600">{title}</p>
          </div>

          
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            aria-pressed={isFollowing}
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold ${
              isFollowing
                ? "bg-gray-200 text-gray-700"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        </div>

        
        <p className="mt-4 text-sm leading-6 text-gray-600">{bio}</p>

        
        <div className="mt-5 grid grid-cols-3 gap-2 border-y border-gray-100 py-4 text-center">
          <div>
            <p className="font-bold text-gray-900">{enrollments}</p>
            <p className="text-sm text-gray-500">Enrollments</p>
          </div>

          <div>
            <p className="font-bold text-gray-900">
              {(followers + (isFollowing ? 1 : 0)).toLocaleString()}
            </p>
            <p className="text-sm text-gray-500">Followers</p>
          </div>

          <div>
            <p className="inline-flex items-center justify-center gap-1 font-bold text-gray-900">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {rating}
            </p>
            <p className="text-sm text-gray-500">Rating</p>
          </div>
        </div>

        
        <h3 className="mt-5 text-sm font-semibold text-gray-900">Expertise</h3>

        <div className="mt-3 flex flex-wrap gap-2">
          {expertise.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}