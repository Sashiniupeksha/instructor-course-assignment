"use client";
import { useState } from "react";
import CourseCard from "@/components/CourseCard";
import InstructorCard from "@/components/InstructorCard";
import { courses, categories } from "@/data/courses";
import { instructors } from "@/data/Instructor";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All Courses");
 const [searchTerm, setSearchTerm] = useState("");
  const filteredCourses =
    selectedCategory === "All Courses"
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white">
      
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-8 py-5 shadow-sm">
        <div className="flex items-center gap-2 font-bold text-xl text-indigo-600">
          <img src="/logo.png" alt="LearnSpace Logo" className="h-8 w-8 object-contain" />
          <span>LearnSpace</span>
        </div>

        <div className="hidden gap-8 md:flex">
          <a href="#" className="text-gray-600 hover:text-indigo-600">Home</a>
          <a href="#courses" className="text-gray-600 hover:text-indigo-600">Explore Courses</a>
          <a href="#instructor" className="text-gray-600 hover:text-indigo-600">Instructors</a>
          <a href="#categories" className="text-gray-600 hover:text-indigo-600">Categories</a>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5">
            <span className="mr-2 text-gray-400">⌕</span>
            <input
              type="text"
              placeholder="Search courses"
              className="bg-transparent text-sm outline-none"
            />
          </div>

          <button className="rounded-full border border-indigo-600 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50">
            Log In
          </button>

          <button className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            Sign Up
          </button>
        </div>
      </nav>

      
      <section className="bg-gradient-to-r from-indigo-50 to-blue-50 px-6 py-20 md:px-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          
          <div>
            <p className="mb-4 inline-flex items-center rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-600 shadow-sm">
              🌟 Practitioner-Led Online Learning
            </p>

            <h2 className="max-w-2xl text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Learn New Skills.
              <span className="text-indigo-600"> Build Your Future.</span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Master modern software engineering, product design, and data systems through project-driven courses crafted by senior industry educators.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() =>
                  document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-full bg-indigo-600 px-8 py-3 font-semibold text-white shadow-md hover:bg-indigo-700"
              >
                Explore Courses →
              </button>

              <button
                onClick={() =>
                  document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-full bg-indigo-100 px-8 py-3 font-semibold text-indigo-700 shadow-md hover:bg-indigo-200"
              >
                Browse Categories
              </button>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <h3 className="text-3xl font-bold text-gray-900">120+</h3>
                <p className="text-gray-500">Expert Courses</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">45,000+</h3>
                <p className="text-gray-500">Active Learners</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">4.9/5</h3>
                <p className="text-gray-500">Average Rating</p>
              </div>
            </div>
          </div>

          
          <div className="relative">
            <img
              src="/learning.jpg"
              alt="Online Learning"
              className="h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[450px]"
            />

            <div className="absolute -bottom-6 -left-5 rounded-xl bg-white p-5 shadow-lg">
              <p className="text-sm font-bold text-gray-900">
                Project-Driven curriculum
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Real-world Engineering and design tracks
              </p>
            </div>

            <div className="absolute -top-4 -right-4 rounded-xl bg-white px-5 py-3 shadow-lg">
              <p className="text-lg font-bold text-gray-900">⭐ 4.9</p>
            </div>
          </div>
        </div>
      </section>

      
      <section id="instructor" className="px-6 py-16 md:px-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-600">
              👤 Featured Instructor
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0F172A] md:text-4xl">
              Learn directly from senior engineers &amp; educators
            </h2>

            <p className="mt-4 text-base leading-relaxed text-gray-600">
              Every LearnSpace course is authored by practitioners shipping
              real-world products giving you architectural clarity, not generic theory.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                  &lt;/&gt;
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    Production Codebases
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-500">
                    Build with Next.js, TypeScript, and modern patterns used in industry.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                  💬
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    Direct Mentor Updates
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-500">
                    Follow instructors for syllabus updates, Q&amp;A sessions,
                    and architecture notes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          
          <div>
            <div className="mt-8">
              <InstructorCard {...instructors[0]} />
            </div>
          </div>
        </div>
      </section>

      
      <section id="courses" className="bg-[#F8F9FC] px-6 py-16 md:px-16">
        <div className="mx-auto max-w-6xl">
         
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] md:text-4xl">
                Explore Popular Courses
              </h2>
              <p className="mt-2 text-gray-600">
                Hands-on programs designed to take you from fundamentals to production readiness.
              </p>
            </div>

            <button
              onClick={() => setSelectedCategory("All Courses")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              View All Courses
              <span aria-hidden="true">→</span>
            </button>
          </div>

          
          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                  selectedCategory === category
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-indigo-300 hover:text-indigo-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.title} {...course} />
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <p className="mt-8 text-center text-gray-500">
              No courses found in this category.
            </p>
          )}
        </div>
      </section>

      
      <section id="categories" className="bg-white px-6 py-16 md:px-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#0F172A]">
            Browse by Category
          </h2>
          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Focused learning tracks structured around modern engineering and design disciplines.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            
            <a
              href="#courses"
              onClick={() => setSelectedCategory("Web Development")}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-400">38 Courses</span>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#0F172A] transition-colors group-hover:text-indigo-600">
                    Web Development
                  </h3>
                  <span className="text-sm text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600">
                    ↗
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  React, Next.js, TypeScript, and modern frontend architecture.
                </p>
              </div>
            </a>

           
            <a
              href="#courses"
              onClick={() => setSelectedCategory("UI/UX Design")}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m12 19 7-7 3 3-7 7-3-3z" />
                    <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                    <path d="m2 2 7.586 7.586" />
                    <circle cx="11" cy="11" r="2" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-400">24 Courses</span>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#0F172A] transition-colors group-hover:text-indigo-600">
                    UI/UX Design
                  </h3>
                  <span className="text-sm text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600">
                    ↗
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Design systems, Figma workflows, accessibility, and prototyping.
                </p>
              </div>
            </a>

           
            <a
              href="#courses"
              onClick={() => setSelectedCategory("Python & Data")}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-400">31 Courses</span>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#0F172A] transition-colors group-hover:text-indigo-600">
                    Python &amp; Data
                  </h3>
                  <span className="text-sm text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600">
                    ↗
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Python fundamentals, data analysis, and backend automation.
                </p>
              </div>
            </a>

           
            <a
              href="#courses"
              onClick={() => setSelectedCategory("Full Stack")}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
                    <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
                    <line x1="6" x2="6.01" y1="6" y2="6" />
                    <line x1="6" x2="6.01" y1="18" y2="18" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-400">27 Courses</span>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#0F172A] transition-colors group-hover:text-indigo-600">
                    Full Stack Engineering
                  </h3>
                  <span className="text-sm text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600">
                    ↗
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Node.js, PostgreSQL, API design, and cloud deployment.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      
      <footer className="bg-[#111936] text-slate-300">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5446E5] text-white">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>
                <span className="text-lg font-bold text-white">LearnSpace</span>
              </div>

              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                Structured engineering and design education taught by senior industry
                practitioners.
              </p>
            </div>

            
            <div>
              <h3 className="text-sm font-bold tracking-wide text-white">Platform</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="#courses" className="transition hover:text-white">Explore Courses</a>
                </li>
                <li>
                  <a href="#instructor" className="transition hover:text-white">Instructors</a>
                </li>
                <li>
                  <a href="#categories" className="transition hover:text-white">Categories</a>
                </li>
              </ul>
            </div>

           
            <div>
              <h3 className="text-sm font-bold tracking-wide text-white">Tracks</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <a
                    href="#courses"
                    onClick={() => setSelectedCategory("Web Development")}
                    className="transition hover:text-white"
                  >
                    Web Development
                  </a>
                </li>
                <li>
                  <a
                    href="#courses"
                    onClick={() => setSelectedCategory("UI/UX Design")}
                    className="transition hover:text-white"
                  >
                    UI/UX Design
                  </a>
                </li>
                <li>
                  <a
                    href="#courses"
                    onClick={() => setSelectedCategory("Python & Data")}
                    className="transition hover:text-white"
                  >
                    Python &amp; Data
                  </a>
                </li>
                <li>
                  <a
                    href="#courses"
                    onClick={() => setSelectedCategory("Mobile Development")}
                    className="transition hover:text-white"
                  >
                    Flutter
                  </a>
                </li>
                <li>
                  <a
                    href="#courses"
                    onClick={() => setSelectedCategory("Database Management")}
                    className="transition hover:text-white"
                  >
                    SQL
                  </a>
                </li>
              </ul>
            </div>

            
            <div>
              <h3 className="text-sm font-bold tracking-wide text-white">Company</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="#" className="transition hover:text-white">About LearnSpace</a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-white">Become an Instructor</a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-white">Support</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        
        <div className="border-t border-slate-800/80">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-slate-400 sm:flex-row md:px-16">
            <p>© 2026 LearnSpace Inc. All rights reserved.</p>

            <div className="flex items-center gap-6">
              <a href="#" className="transition hover:text-white">Privacy Policy</a>
              <a href="#" className="transition hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}