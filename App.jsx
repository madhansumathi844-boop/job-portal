import React, { useState, useMemo } from "react";
import { Search, GraduationCap } from "lucide-react";
import { jobs } from "./data/jobs";
import JobCard from "./components/JobCard";
import JobDetail from "./components/JobDetail";
import Filters from "./components/Filters";
import "./App.css";

const defaultFilters = {
  role: "All Roles",
  location: "All Locations",
  type: "All Types",
  bookmarkedOnly: false,
};

export default function App() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [selectedJob, setSelectedJob] = useState(null);
  const [bookmarks, setBookmarks] = useState(new Set());

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setSearch("");
    setFilters(defaultFilters);
  };

  const toggleBookmark = (id) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q));

      const matchRole = filters.role === "All Roles" || job.role === filters.role;
      const matchLocation = filters.location === "All Locations" || job.location === filters.location;
      const matchType = filters.type === "All Types" || job.type === filters.type;
      const matchBookmark = !filters.bookmarkedOnly || bookmarks.has(job.id);

      return matchSearch && matchRole && matchLocation && matchType && matchBookmark;
    });
  }, [search, filters, bookmarks]);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <GraduationCap size={26} strokeWidth={2} />
            <span>PlacementCell</span>
          </div>
          <div className="search-bar">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search by title, company or skill…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="bookmark-count">
            {bookmarks.size > 0 && (
              <span className="saved-badge">{bookmarks.size} saved</span>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <h1>Find your first <span className="accent">opportunity</span></h1>
        <p>Explore curated job openings for students and fresh graduates across India.</p>
      </section>

      {/* Body */}
      <main className="main-layout">
        <Filters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
          totalCount={jobs.length}
          filteredCount={filtered.length}
        />

        <section className="jobs-grid-section">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>No jobs match your search.</p>
              <button className="reset-btn" onClick={handleReset}>Clear filters</button>
            </div>
          ) : (
            <div className="jobs-grid">
              {filtered.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onView={setSelectedJob}
                  onBookmark={toggleBookmark}
                  isBookmarked={bookmarks.has(job.id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Detail Modal */}
      {selectedJob && (
        <JobDetail
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onBookmark={toggleBookmark}
          isBookmarked={bookmarks.has(selectedJob.id)}
        />
      )}
    </div>
  );
}
